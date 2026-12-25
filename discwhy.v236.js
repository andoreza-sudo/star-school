/* Whistlestop discwhy v236. BUILT by tools/build.py from d-why.js: never edit by hand.
   index.html v236 loads this file on demand (partsThen in src/js/90-app.js, P6-02), after data.v236.js. */
/* ---------- WHY: the Discover "why" lines of Nature Trail (d_nature, Pre-K and K), Science Lab (d_lab, grade 3), Star Observatory
   (d_cosmos, grade 5) and (WHY-3) Discovery Garden (d_garden, grades 1-2; DEEP-15), Canyon Trail (d_canyon, grade 4) and Volcano Ridge
   (d_ridge, grade 6; DISC-46), part discwhy (SPLIT-WHY: the Discover map loads it beside teaches). Made from docs/drafts/WHY-NATURE-READ.md, WHY-LAB-READ.md,
   WHY-COSMOS-READ.md (reviewed owner 2026-11-28; the coal line of sci_earth 2 #33 in the words approved 2026-11-28, the axis line of
   sci_earth 3 in those of 2026-11-29), WHY-GARDEN-READ.md, WHY-CANYON-READ.md and WHY-RIDGE-READ.md (reviewed owner 2026-11-29), each line
   and template word for word. Recorded (REC-WHY, owner decision 2026-11-29: audio/disc/, EN_DISC).
   DWHY(id, item, q) (called by bankBuild, 37-bank.js, for every bank question) sets q.after, the line the round says after the answer
   (50-round.js: after the cheer on a right answer; in place of "The answer is ..." after the second miss), and q.aw, the extra time
   before the next question so the line is heard to its end. Only the choice items of the 33 stops of the six worlds get a line,
   by skill and level, then the exact question text (question#answer where a stop asks one question with several answers: "Which
   one is alive?"); the geo_us 1 rows built from the state tables (d-disc2-soc.js) fill their row type's template from the row's
   question and answer. Nature Trail's "(grade 1+)" rows (RELA-YOUNG) have their line for the 1st graders who meet them. Sort, match,
   order and mark items get none. Before the part loads DWHY is not defined, so the question is the same, without a line. No data row
   changes. tools/test.js "WHY-LAB" checks all of it. */
// skill and level -> one line per item: question | why
const DWHY_T = {
  'sci_life 1': `
Which one is alive?#a tree|A tree is alive. It drinks water, grows taller, and makes new leaves.
Which one is alive?#a puppy|A puppy is alive. It eats, drinks, grows, and runs around.
Which one is alive?#a daisy|A daisy is alive. It drinks water and grows from a tiny seed.
Which one is alive?#a goldfish|A goldfish is alive. It swims, eats fish food, and grows.
Which one is alive?#a butterfly|A butterfly is alive. It flies, sips from flowers, and lays eggs.
Which one is alive?#a worm|A worm is alive. It wiggles, eats bits of dirt and leaves, and grows.
Which one is NOT alive?#a rock|A rock is not alive. It never eats, drinks, or grows.
Which one is NOT alive?#a spoon|A spoon is not alive. It cannot eat, grow, or move by itself.
Which one is NOT alive?#a toy robot|A toy robot is not alive. It never eats, drinks, or grows.
Which one is NOT alive?#a bicycle|A bicycle is not alive. It moves only when someone pedals it.
Which one is NOT alive?#a blanket|A blanket is not alive. It keeps you warm, but it never grows.
Which one is NOT alive?#a snowman|A snowman is not alive. It is made of snow, and it melts.
Which one needs food and water to live?|A hamster is alive, so it needs food and water every day.
Which thing do ALL living things do?|All living things grow and change, like a tiny seed becoming a big plant.
A baby dog is called a ___.|A baby dog is a puppy. Puppies drink milk from their mom.
A baby cat is called a ___.|A baby cat is a kitten. Kittens play, purr, and grow into cats.
A baby cow is called a ___.|A baby cow is a calf. A calf drinks milk from its mother.
A baby sheep is called a ___.|A baby sheep is a lamb. Lambs have soft, curly wool.
A baby horse is called a ___.|A baby horse is a foal. A foal stands on long, wobbly legs.
A baby pig is called a ___.|A baby pig is a piglet. Piglets oink and stay close to their mom.
A baby chicken is called a ___.|A baby chicken is a chick. Chicks are fluffy and say peep, peep.
A baby duck is called a ___.|A baby duck is a duckling. Ducklings swim behind their mother in a line.
A baby frog is called a ___.|A baby frog is a tadpole. It swims in water with its tail.
A baby bear is called a ___.|A baby bear is a cub. Cubs stay close to their mother bear.
A baby lion is called a ___.|A baby lion is a cub. Lion cubs play and wrestle together.
A baby goat is called a ___.|A baby goat is a kid. Kids love to jump and climb.
Which baby animal hatches from an egg?|A chick hatches from an egg. It pecks its way out of the shell.
A puppy grows up to be a ___.|A puppy's mom and dad are dogs. A puppy grows into a dog.
A kitten grows up to be a ___.|A kitten's mom and dad are cats. A kitten grows into a cat.
A tadpole grows up to be a ___.|A tadpole grows legs and loses its tail. Then it is a frog.
Which animal is covered in feathers?|A duck is covered in feathers. They keep it warm and dry in water.
Which animal has fur?|A bear has thick, soft fur that keeps it warm.
Which animal has scales?|A fish has scales. They cover its body like tiny shiny tiles.
Which animal has a hard shell on its back?|A turtle has a hard shell. It pulls its head inside to stay safe.
Which animal has thick wool?|A sheep has thick wool. People make it into warm sweaters and socks.
What covers a bird's body?|Feathers cover a bird's body. They help it stay warm and fly.
What covers a fish's body?|Scales cover a fish's body. They are smooth, slippery, and shiny.
What covers a dog's body?|Fur covers a dog's body. You can pet its soft fur.
A turtle has a hard ___ on its back.|A turtle has a hard shell on its back, like a suit of armor.
Which animal does NOT have fur?|A fish does not have fur. Its body is covered in scales.
Which animal lays eggs?|A hen lays eggs. The eggs we eat for breakfast come from hens.
What do wings and feathers help most birds do?|Wings and feathers help most birds fly up into the sky.
Fur helps keep an animal ___.|Fur keeps an animal warm, like a cozy coat on a cold day.
Where does a fish live?|A fish lives in water. It swims with fins and breathes with gills.
The place where an animal lives is its ___.|An animal's home in nature is its habitat. It has food, water, and shelter.
Which animal lives in the ocean?|A whale lives in the ocean. It swims in the deep, salty sea.
Which animal lives in a pond?|A frog lives in a pond. It swims and hops on lily pads.
Which animal lives in a very cold, icy place?|A polar bear lives on cold ice and snow. Thick fur keeps it warm.
Which animal lives in a hot, dry desert?|A camel lives in the hot, dry desert. It can go days without drinking.
Which animal lives on a farm?|A cow lives on a farm. Farmers give it grass and hay to eat.
Which animal lives in a tree?|A monkey lives in trees. It climbs and swings from branch to branch.
Where do many birds build their nests?|Many birds build nests in trees, high up and safe.
Where does a honeybee live?|A honeybee lives in a hive with lots of other bees.
Where does a rabbit make its home?|A rabbit lives in a burrow, a hole it digs in the ground.
Which animal lives in a forest?|A deer lives in a forest. It eats leaves and hides among the trees.
A polar bear lives in a place that is ___.|A polar bear lives where it is cold and icy, near the North Pole.
A shark lives in the ___.|A shark lives in the ocean. It swims in salty sea water.
A cactus grows in the ___.|A cactus grows in the desert. It can live a long time without rain.
A water lily grows in a ___.|A water lily grows in a pond. It floats on the still water.
Which part of a plant is under the ground?|Roots grow under the ground. They hold the plant in the soil.
Which part of a plant takes in water from the soil?|Roots take in water from the soil, like straws for the plant.
Which part of a plant holds it up tall?|The stem holds a plant up tall and carries water to the leaves.
The colorful part that makes seeds is the ___.|The flower is the colorful part that makes seeds. Bees love to visit it.
Which part of a plant is usually green and flat?|A leaf is usually green and flat. It soaks up sunlight for the plant.
Leaves use sunlight to help a plant make its ___.|Leaves use sunlight, air, and water to make the plant's food.
A new plant can grow from a ___.|A new plant grows from a seed. Plant it, water it, and watch.
What do seeds need to start growing?|Seeds need water and warmth to start growing. Then a tiny root pokes out.
Which part of a plant is a carrot?|A carrot is a root. It grows down under the ground.
Which part of a plant is lettuce?|Each piece of lettuce is a leaf. We eat the green, crunchy leaves.
The pretty rose is the plant's ___.|A rose is a flower. It has soft, colorful petals.
Where do most plants get their water?|Most plants get water from the soil. Their roots drink it up.
Which part of a flower smells sweet and has bright colors?|Petals are the bright, sweet-smelling parts of a flower.
The tall, strong middle part of a tree is its ___.|A tree's trunk is its tall, strong middle. Bark covers the outside.
What do plants need to grow?|Plants need sunlight and water to grow. Without them, they droop.
What do animals need to live?|Animals need food, water, and air to live, just like you.
Which one do all living things need?|All living things need water. Without it, plants droop and animals get thirsty.
A plant on a dark shelf gets weak. What is it missing?|The plant is missing light. Plants need sunlight to grow strong.
A dog is thirsty. What does it need?|A thirsty dog needs water. Fill its bowl so it can drink.
A hungry kitten needs ___.|A hungry kitten needs food to grow big and strong.
A plant that never gets any water will ___.|A plant that never gets water will droop and dry up.
What do we breathe in?|We breathe in air, all day and all night.
A shelter is ___.|A shelter is a safe place to stay, like a house, nest, or den.
Which one does a living thing NOT need to stay alive?|A video game is fun, but nobody needs one to stay alive.
Which body part do you use to see?|You see with your eyes. Close them, and everything goes dark.
Which body part do you use to hear?|You hear with your ears. They catch sounds all around you.
Which body part do you use to smell?|You smell with your nose, like when you sniff cookies baking.
Which body part do you use to taste?|You taste with your tongue. It can tell sweet from sour.
Which part of your body feels if something is soft or rough?|Your skin feels if something is soft or rough when you touch it.
You smell a flower with your ___.|You smell a flower with your nose. Breathe in slowly and sniff.
You taste ice cream with your ___.|You taste ice cream with your tongue when you lick it.
Which sense do you use to read a book?|You read a book with sight. Your eyes see the words and pictures.
Which sense do you use to hear music?|You hear music with your sense of hearing. Your ears do the work.
Which sense tells you that a blanket is soft?|Touch tells you a blanket is soft. You feel it with your skin.
Which sense tells you that a lemon is sour?|Taste tells you a lemon is sour, the moment you bite it.
How many main senses do people have?|People have five main senses: sight, hearing, smell, taste, and touch.`,
  'sci_earth 1': `
What do you wear on a rainy day?|A raincoat keeps you dry on a rainy day. Rain rolls right off.
What falls from clouds on a rainy day?|Rain falls from clouds. Drops of water land on the ground.
Snow is frozen ___.|Snow is frozen water. Bring snow inside, and it melts into water.
A kite flies best on a ___ day.|A kite flies best on a windy day. The wind lifts it up high.
What do we use to measure how hot or cold it is?|A thermometer measures how hot or cold it is.
A rainbow can appear when the sun shines after ___.|A rainbow can appear when the sun shines after rain, through the leftover drops.
Which word tells about the weather?|Cloudy tells about the weather. It means clouds fill the sky.
It is hot and bright and the sun is shining. What kind of day is it?|Hot and bright with the sun shining means it is a sunny day.
What kind of day is it when white flakes fall from the sky?|White flakes falling from the sky mean it is a snowy day.
Puddles, gray clouds and umbrellas. What kind of day is it?|Puddles, gray clouds, and umbrellas mean it is a rainy day.
Leaves and flags flutter and kites zoom up high. What kind of day is it?|Fluttering leaves and zooming kites mean it is a windy day.
The sky is gray and full of clouds, but no rain is falling. What kind of day is it?|A gray sky full of clouds, with no rain, is a cloudy day.
What do you wear on a cold, snowy day?|Mittens keep your hands warm on a cold, snowy day.
What can you hold over your head to stay dry in the rain?|An umbrella over your head keeps the rain off you.
Which one is NOT weather?|A tree is not weather. Weather is what the sky and air are doing.
Clouds are made of tiny drops of ___.|Clouds are made of tiny drops of water, too small to see alone.
Which season is usually the coldest?|Winter is usually the coldest season. It can bring ice and snow.
Which season is usually the hottest?|Summer is usually the hottest season, time for shorts and sunscreen.
In which season do flowers start to bloom?|Flowers start to bloom in spring, when the days get warmer.
In which season do many leaves turn red and orange and drop?|In fall, many leaves turn red and orange and drop to the ground.
How many seasons are in a year?|A year has four seasons: spring, summer, fall, and winter.
Which season comes after winter?|Spring comes after winter. The snow melts and flowers start to grow.
Which season comes after spring?|Summer comes after spring. The days get long and hot.
Which season comes after summer?|Fall comes after summer. The air gets cool and leaves drop.
Which season comes after fall?|Winter comes after fall. The days get cold and short.
We build snowmen in the ___.|We build snowmen in winter, when snow covers the ground.
Swimming at the beach is most fun in the ___.|Summer is the hot season, so swimming at the beach is most fun then.
Mittens, hot cocoa and a snowman. Which season is it?|Mittens, hot cocoa, and a snowman all mean it is winter.
When can we see stars in the sky?|We see stars at night, when the sky is dark.
The sun rises in the ___.|The sun rises in the morning, and the sky gets light.
The sun sets in the ___.|The sun sets in the evening, and then it gets dark.
Which part of the day is dark?|Night is the dark part of the day, when we sleep.
During the day, most of our light comes from the ___.|During the day, most of our light comes from the sun.
Which one shines in the night sky?|The moon shines in the night sky while we sleep.
Which animal is usually awake at night?|An owl is usually awake at night. It sleeps during the day.
A shadow is made when something blocks the ___.|A shadow is made when something blocks the light, like your hand.
Day ends and night begins when the sun ___.|Night begins when the sun goes down and the sky gets dark.
What time of day is it when the sun is high in the sky?|At noon, the sun is high in the sky. It is lunchtime.
Which one is NOT in the sky at night?|A rainbow needs sunshine, so you do not see one at night.
The sun is a ___.|The sun is a star. It is the closest star to us.
Which one gives us heat and light?|The sun gives us heat and light. Feel it warm your face.
The moon shines because light from the ___ bounces off it.|The moon makes no light. Light from the sun bounces off it.
What shape does a full moon look like?|A full moon looks like a big, round circle.
Which one twinkles in the night sky?|Stars twinkle in the night sky, like tiny blinking lights.
How does the sun make us feel on a bright summer day?|The sun makes us feel warm on a bright summer day.
The sun looks small because it is very ___ away.|The sun is huge, but it is very far away, so it looks small.
The star closest to Earth is the ___.|The sun is the star closest to Earth, so it looks big and bright.
The sun gives our world ___.|The sun gives our world light and heat, every single day.
What is the moon mostly made of?|The moon is mostly rock. Its ground is gray, bumpy, and dusty.
Most of Earth's surface is covered by ___.|Water covers most of the Earth. Look at a globe: it is mostly blue.
A very big body of salty water is called ___.|An ocean is a very big body of salty water.
Water that flows along in a long line is a ___.|A river is water that flows along in a long line.
Land with water all around it is called ___.|An island is land with water all around it.
A big body of water with land all around it is a ___.|A lake is a big body of water with land all around it.
A very tall, rocky piece of land is a ___.|A mountain is very tall, rocky land. It takes a long time to climb.
The low land between mountains is a ___.|A valley is the low land between mountains.
A small, round bump of land is a ___.|A hill is a small, round bump of land. You can roll down one.
Sand along the edge of the ocean is a ___.|A beach is the sand along the edge of the ocean.
A very dry place with lots of sand is a ___.|A desert is a very dry place with lots of sand and little rain.
Ocean water tastes ___.|Ocean water tastes salty, because it has lots of salt in it.
Which one is NOT a body of water?|A hill is land, not water. You can walk up a hill.
Which one is land, not water?|A mountain is land, not water. You can climb up a mountain.`,
  'sci_phys 1': `
Kicking a ball is a ___.|Kicking a ball is a push. Your foot sends it away from you.
Pulling a wagon by its handle is a ___.|Pulling a wagon is a pull. You tug the handle toward you.
Pushing a friend on a swing is a ___.|Pushing a swing is a push. Your hands send it away from you.
Opening a drawer by its knob is a ___.|Opening a drawer is a pull. You tug the knob toward you.
Closing a door by pressing on it is a ___.|Closing a door by pressing on it is a push, away from you.
Which one is a pull?|Tugging a rope is a pull. You bring the rope toward you.
Which one is a push?|Pushing a stroller is a push. Your hands move it away from you.
A push or a pull can make an object ___.|A push or a pull can make an object move, like a kicked ball.
What do we call a push or a pull?|A push or a pull is called a force.
Which push will send a ball the farthest?|A big push sends a ball the farthest. Push hard, and it zooms.
A ball rolls on the grass and nobody pushes it again. What happens?|A rolling ball slows down and stops. The grass rubs against it.
You let go of a ball. Which way does it fall?|A ball you let go of falls down to the ground.
Which one is soft?|A pillow is soft. It squishes when you squeeze it.
Which one is hard?|A rock is hard. Squeeze it, and it does not squish.
Which one is rough?|Sandpaper is rough. It feels scratchy and bumpy under your fingers.
Which one is smooth?|A glass marble is smooth. Your finger slides right over it.
Which one is shiny?|A mirror is shiny. Light bounces off it, and you see yourself.
Which one is bendy?|A rubber band is bendy. It stretches and bends, then snaps back.
Which one can you see through?|You can see through a window. Its clear glass lets light in.
A log from a tree is made of ___.|A log is made of wood. Wood comes from trees.
A window is made of ___.|A window is made of glass, so you can see through it.
A woolly sweater is made from the ___ of a sheep.|A woolly sweater is made from a sheep's wool.
Which one would float on water?|A rubber duck floats on water. It is light and full of air.
Which one would sink in water?|A rock sinks in water. It is heavy for its size.
Which one soaks up water best?|A sponge soaks up water best. Its tiny holes fill with water.
What could keep you dry in the rain?|A raincoat keeps you dry. Rain slides right off it.
Which one can you bend easily?|Paper bends easily. You can fold it in half.
How do you make sound with a drum?|You hit a drum to make a sound. Tap it and hear it boom.
When you pluck a guitar string you can see it ___.|A plucked guitar string shakes back and forth. That shaking makes the sound.
Which one is the loudest?|A fire truck siren is the loudest. It is loud so everyone hears it.
Which one is the quietest?|A whisper is the quietest. It is soft and hushed.
Which one makes its own light?#a flashlight|A flashlight makes its own light. Click it on, and it shines.
Which one makes its own light?#the sun|The sun makes its own light. It is a giant, glowing star.
What do you see when something blocks the light?|When something blocks the light, you see a shadow.
A mirror ___ light so you can see yourself.|A mirror bounces light back, so you can see yourself.
Which one can you hear but NOT hold in your hand?|You can hear a song, but you cannot hold it in your hand.
If you hit a bell harder, the sound gets ___.|Hit a bell harder, and the sound gets louder.
In a dark room, what helps you see?|A flashlight helps you see in a dark room. It lights the way.
Which one makes a sound when you shake it?|A rattle makes a sound when you shake it, from the bits inside.
Which one is a liquid?#water|Water is a liquid. You can pour it, and it splashes.
Which one is a solid?#a ball|A ball is a solid. It keeps its shape, even when you hold it.
Which one keeps its shape on a table?|A block is a solid, so it keeps its shape on a table.
Which one spreads out into a puddle if you spill it?|Juice is a liquid. Spill it, and it spreads into a puddle.
Which one can be poured into a cup?|Milk is a liquid, so you can pour it into a cup.
Ice is water that is ___.|Ice is frozen water. Water turns to ice when it gets very cold.
When ice gets warm it ___.|When ice gets warm, it melts back into water.
Water put in the freezer becomes ___.|Water in the freezer becomes ice. It gets cold and hard.
Which one is a solid?#ice|Ice is a solid. It keeps its shape until it melts.
Which one is a liquid?#honey|Honey is a liquid. It pours slowly, but it still pours.
Which one is NOT a liquid?|A crayon is not a liquid. It is a solid that keeps its shape.
A liquid takes the shape of the ___ it is poured into.|A liquid takes the shape of its container, like juice in a cup.`,
  'geo_world 1': `
On a compass, the letter N stands for ___.|On a compass, the letter N stands for north.
On most maps, north is at the ___ of the map.|On most maps, north is at the top.
On most maps, south is at the ___ of the map.|On most maps, south is at the bottom, across from north.
On most maps, east is on the ___ side of the map.|On most maps, east is on the right side.
On most maps, west is on the ___ side of the map.|On most maps, west is on the left side.
The Sun comes up in the east and goes down in the ___.|The Sun comes up in the east and goes down in the west.
The opposite of north is ___.|South is the opposite of north. They point opposite ways.
The opposite of east is ___.|West is the opposite of east. They point opposite ways.
If you face north, east is on your ___.|When you face north, east is on your right side.
If you face north, west is on your ___.|When you face north, west is on your left side.
A map is a drawing of a place as seen from ___.|A map shows a place from above, like a bird flying over it.
The tool that shows which way is north is a ___.|A compass shows which way is north. Its needle points north.
A small picture on a map, such as a tree or a house, is a ___.|A small picture on a map, like a tree, is a symbol.
A map key tells you what the ___ on the map mean.|A map key tells what the symbols on the map mean.
Which one is a direction word?|South is a direction word, like north, east, and west.
A map of your classroom shows ___.|A classroom map shows where things are, like desks and the door.
Which one is a compass direction?|West is a compass direction, like north, east, and south.
If you walk toward the place where the Sun sets, you are walking ___.|The Sun sets in the west, so walking toward it is walking west.
On a map, the top is north. Which way is the bottom of the map?|If the top is north, the bottom of the map is south.
A very tall landform with a peak is a ___.|A mountain is a very tall landform with a pointy peak on top.
A low area of land between mountains or hills is a ___.|A valley is low land between mountains or hills.
Land that has water all around it is called ___.|An island is land with water all around it.
A big flat area of land is a ___.|A plain is a big, flat area of land, flat like a table.
A hill is ___ than a mountain.|A hill is smaller than a mountain. A mountain is much taller.
A large area of very dry land with little rain is a ___.|A desert is very dry land that gets little rain.
A body of water with land all around it is a ___.|A lake is a body of water with land all around it.
A stream of water that flows across the land to the sea is a ___.|A river is water that flows across the land to the sea.
A mountain that can erupt with hot melted rock is a ___.|A volcano is a mountain that can erupt with hot, melted rock.
Land with water on three sides is a ___.|A peninsula is land with water on three sides. One side touches more land.
A deep, narrow valley with steep sides, often cut by a river, is a ___.|A canyon is a deep valley with steep sides, often cut by a river.
The sandy or rocky land beside the sea is a ___.|A beach is the sandy or rocky land beside the sea.
Which one is NOT a landform?|A cloud is not a landform. It floats in the sky, not on land.
Which one is a body of water?|An ocean is a body of water, a huge, salty sea.
A flat-topped area of high land is a ___.|A plateau is high land with a flat top, like a table.
A river that drops over a high cliff makes a ___.|A river dropping over a high cliff makes a waterfall.
A part of the ocean that cuts into the land is a ___.|A bay is a part of the ocean that cuts into the land.
Which landform is usually the highest?|A mountain is usually the highest landform, with a peak way up high.
How many continents are there?|There are seven continents. You can count them on seven fingers.
Which continent is the biggest?|Asia is the biggest continent. It has the most land.
Which continent is the coldest and covered in ice?|Antarctica is the coldest continent. Thick ice covers almost all of it.
People in most of the United States live on the continent of ___.|The United States is on the continent of North America.
Which continent has the Amazon rain forest?|The Amazon rain forest is in South America. It is hot, wet, and green.
Which continent is mostly one country?|Almost all of the continent of Australia is one country, also called Australia.
Which continent has the Sahara Desert?|The Sahara Desert is in Africa. It is huge, hot, and sandy.
Giraffes live in the wild on the continent of ___.|Giraffes live in the wild in Africa, eating leaves from tall trees.
The South Pole is on the continent of ___.|The South Pole is in Antarctica, the icy land at the bottom of Earth.
China is on the continent of ___.|China is on the continent of Asia.
Mexico is on the continent of ___.|Mexico is in North America, just south of the United States.
Brazil is on the continent of ___.|Brazil is in South America. The Amazon rain forest is there.
France is on the continent of ___.|France is on the continent of Europe.
A continent is a very large piece of ___.|A continent is a very large piece of land. Earth has seven.
Africa, Antarctica, Asia, Australia, Europe, North America and ___ are the seven continents.|The seventh continent is South America. It is south of North America.
Which one of these is a continent?|Europe is a continent, a big piece of land with many countries.
Which continent has the most people?|Asia has the most people of any continent.
Which is the biggest ocean?|The Pacific Ocean is the biggest ocean on Earth.
Which is the smallest ocean?|The Arctic Ocean is the smallest ocean. It is cold and icy.
Which ocean is between North America and Europe?|The Atlantic Ocean lies between North America and Europe.
Which ocean touches the west coast of the United States?|The Pacific Ocean touches the west coast of the United States.
Which ocean touches the east coast of the United States?|The Atlantic Ocean touches the east coast of the United States.
Most of Earth's surface is covered by ___.|Water covers most of Earth's surface. A globe looks mostly blue.
Which one is an ocean?|The Atlantic is an ocean, a huge body of salty water.
Ocean water tastes ___.|Ocean water tastes salty. It has lots of salt in it.
Which ocean is at the very top of the world, around the North Pole?|The Arctic Ocean is at the top of the world, around the North Pole.
Which ocean flows all the way around Antarctica?|The Southern Ocean flows all the way around Antarctica.
Earth's five oceans are the Pacific, Atlantic, Indian, Arctic and ___.|The fifth ocean is the Southern Ocean. It circles Antarctica.`,
  'civ 1': `
Who helps put out fires?|A firefighter puts out fires with water from a big hose.
Who helps keep us safe in our town?|A police officer helps keep everyone in our town safe.
Who helps sick people feel better?|A doctor helps sick people feel better and stay healthy.
Who brings letters and packages to our homes?|A mail carrier brings letters and packages to our homes.
Who teaches students at school?|A teacher teaches students at school, like reading and counting.
Who takes care of your teeth?|A dentist takes care of your teeth and helps keep them clean.
Who grows food for us on a farm?|A farmer grows food for us, like corn, apples, and carrots.
Who drives the big yellow bus to school?|A bus driver drives the big yellow bus to school and home.
Who helps you find and borrow books?|A librarian helps you find books and borrow them from the library.
Who takes care of sick pets and farm animals?|A veterinarian, or vet, takes care of sick pets and farm animals.
Who builds houses and buildings?|A builder builds houses and buildings with wood, bricks, and tools.
Who collects the trash and recycling?|A sanitation worker collects the trash and recycling from our homes.
Community helpers are people who ___.|Community helpers do jobs that help others, like teaching or putting out fires.
Who makes bread and cakes in a bakery?|A baker makes bread and cakes in a bakery.
Why do we have rules at school?|School rules keep everyone safe and fair, so we can all learn.
What should you do before you cross a street?|Before you cross a street, stop and look both ways for cars.
At a red light, cars must ___.|At a red light, cars must stop and wait.
A rule made for everyone in a town, state or country is called a ___.|A rule for everyone in a town, state, or country is a law.
Who must follow the law?|Everyone must follow the law, kids and grown-ups too.
A good rule for the playground is to ___.|Taking turns is a good playground rule. Everyone gets to play.
If someone breaks a rule, there is a ___.|Breaking a rule brings a consequence, like losing a turn.
Wearing a seat belt is a rule that keeps you ___.|A seat belt keeps you safe in the car.
Raising your hand in class helps everyone ___.|Raising your hand helps everyone get a turn to talk.
Which is a fair way to share a toy?|Taking turns is a fair way to share. Everyone gets a turn.
A good citizen follows the rules and ___.|A good citizen follows the rules and helps others.
Voting is a fair way for a group to ___.|Voting is a fair way for a group to make a choice. Everyone counts.
Walking in the hallway at school helps keep everyone ___.|Walking in the hallway keeps everyone safe from bumps and falls.
The flag of the United States has ___ stripes.|The United States flag has 13 stripes, red and white.
The flag of the United States has ___ stars.|The United States flag has 50 stars, one for each state.
Each star on the United States flag stands for a ___.|Each star on the flag stands for a state. There are 50 stars.
The 13 stripes on the flag stand for the first 13 ___.|The 13 stripes stand for the first 13 colonies, where our country began.
The Statue of Liberty is a symbol of ___.|The Statue of Liberty is a symbol of freedom. Liberty means freedom.
The bald eagle is a symbol of the ___.|The bald eagle is a symbol of the United States.
The colors of the United States flag are red, white and ___.|The flag's colors are red, white, and blue.
The Statue of Liberty holds a ___ in her raised hand.|The Statue of Liberty holds a torch up high in her hand.
A symbol is a picture or thing that stands for an ___.|A symbol stands for an idea, like a heart stands for love.
A red eight-sided sign on a street corner tells drivers to ___.|A red eight-sided sign is a stop sign. It tells drivers to stop.
A national anthem is a ___ about a country.|A national anthem is a song about a country.
Which one is a United States symbol?|The bald eagle is a symbol of the United States, strong and free.
The White House is where the President lives and ___.|The President lives and works in the White House.
Washington, D.C. is the ___ of the United States.|Washington, D.C. is the capital of the United States. Our country's leaders work there.
Which is a need?#food|Food is a need. Everyone must eat to live and grow.
Which is a want?#a new toy|A new toy is a want. It is fun, but not a must-have.
Which is a need?#clean water|Clean water is a need. We must drink it to stay healthy.
Which is a want?#a game|A game is a want. It is fun, but we can live without it.
People need ___ to stay safe from the weather.|People need shelter, like a home, to stay safe from the weather.
Food, water, clothes and a home are all ___.|Food, water, clothes, and a home are needs. We must have them.
Things we would like to have but can live without are ___.|Things we would like but can live without are wants.
A need is something you must have to ___.|A need is something you must have to live and stay healthy.
Which is a need on a freezing day?|A warm coat is a need on a freezing day. It keeps you warm.
Which is a want?#a toy robot|A toy robot is a want. It is fun, but not a must-have.
Saving money means keeping some to use ___.|Saving money means keeping some to use later.
A community is a group of people who ___.|A community is people who live, work, or play in the same place.
Where can you borrow books for free?|You can borrow books for free at a library, then bring them back.
A big place with many people and tall buildings is a ___.|A city is a big place with many people and tall buildings.
A town park is a place for everyone to ___.|A town park is for everyone to share and enjoy.
People in a community can help each other by ___.|People in a community help each other by working together.
A mayor is the leader of a ___.|A mayor is the leader of a town or city.
A principal is the leader of a ___.|A principal is the leader of a school.
Which is a way to be a good neighbor?|Helping with a chore is a way to be a good neighbor.
What do we call the people who live near you?|The people who live near you are your neighbors.
A fire station is where ___ work.|Firefighters work at a fire station, where the fire trucks wait.
A post office is where you can ___.|At a post office, you can mail a letter.
A hospital is a place where ___.|A hospital is where sick people get care from doctors and nurses.
A bus or a train helps people ___.|A bus or a train helps people get from place to place.`,
  'sci_life 2': `
A butterfly hatches from an egg as a ___.|A butterfly's egg hatches into a caterpillar, a hungry crawler that eats leaves and grows before it makes a chrysalis.
The stage of a butterfly's life spent inside a chrysalis is the ___.|Inside the chrysalis, the pupa changes its whole body. It goes in a caterpillar and comes out a butterfly.
A young frog that lives in water and has a tail is a ___.|Frogs start life in water as tadpoles. A tadpole swims with its tail and breathes with gills, like a fish.
A tadpole grows legs and lungs and becomes a ___.|Legs let a frog hop on land, and lungs let it breathe air, so the tadpole becomes a frog.
A hen's egg hatches into a ___.|Birds hatch from eggs, and a baby chicken is called a chick. Calves, cubs and pups grow inside their mothers.
Which is the first stage in the life cycle of most plants?|Most plants begin as a seed. A tiny new plant and its food are packed inside, waiting to grow.
A seed that starts to grow roots and a shoot is said to ___.|To germinate means to start growing. Water and warmth wake up the seed, so it sends out a root and a shoot.
The stages of a living thing's life, from birth to death, make up its ___.|A life cycle is all the stages from birth to death. The stages repeat when the grown-up has young of its own.
Which animal does NOT change its body shape as it grows, but only gets bigger?|A puppy already looks like a small dog and just grows bigger. Frogs, butterflies and beetles change shape completely.
Which of these has a pupa stage?|Beetles, like butterflies, rest as a pupa while their body changes. Humans, dogs and birds just grow bigger.
In a food chain, plants are called ___ because they make their own food.|Plants are producers because they produce, or make, their own food from sunlight, air and water.
An animal that hunts other animals for food is a ___.|A predator hunts other animals for food. Lions, owls and sharks are predators.
An animal that is hunted by another animal is called ___.|Prey is an animal that gets hunted and eaten. A mouse is prey for an owl.
Mushrooms and some bacteria break down dead plants and animals. They are ___.|Decomposers break down dead things into tiny bits. That puts food back into the soil for new plants.
An animal that eats only plants is a ___.|Herbivores eat only plants, like grass and leaves. Cows, rabbits and deer are herbivores.
An animal that eats only other animals is a ___.|Carnivores eat only other animals. Lions, wolves and sharks are carnivores.
An animal that eats both plants and animals is called ___.|Omnivores eat both plants and animals. Bears, raccoons and chickens are omnivores.
An arrow in a food chain shows where the ___ goes.|Each arrow points from the food to the eater. It shows the energy the eater gets for running and growing.
Almost every food chain starts with energy from the ___.|Plants use sunlight to make food, and animals eat the plants. So the energy first came from the Sun.
A snake that eats mice is the ___ of the mice.|The snake hunts and eats the mice, so the snake is the predator and the mice are its prey.
Which food chain is in the right order, from food to eater?|Energy moves from food to eater. The rabbit eats the grass, and then the fox eats the rabbit.
Most of the insects a frog eats disappear from its pond. What happens to the frogs?|With fewer insects, the frogs have less to eat. When food runs low, fewer frogs can live in the pond.
A polar bear's thick fur and layer of fat help it stay warm in the ___.|The Arctic is freezing cold. Thick fur and a layer of fat keep the polar bear's body heat in.
A cactus stores water in its thick stem. This helps it live in the ___.|Deserts get very little rain. A cactus soaks up water when it rains and saves it in its stem.
A giraffe's long neck helps it ___.|A long neck lets a giraffe reach leaves high in trees, where most other animals cannot reach.
A stick insect looks like a twig. This helps it ___.|Looking like a twig is a kind of hiding. Birds and other hungry animals pass right by without seeing it.
A duck's webbed feet help it ___.|Webbed feet work like paddles. The skin between the toes pushes lots of water, so the duck can swim.
A bird's beak is shaped to fit ___.|A beak is a tool for eating. Strong, thick beaks crack seeds, and long, thin beaks sip nectar from flowers.
A body part or habit that helps a living thing survive where it lives is called ___.|An adaptation is a body part or habit that helps a living thing survive, like thick fur in the cold.
Birds that fly far away for the winter to find food and warmth are ___.|Migrating means traveling far when the seasons change. Many birds fly south to find food and warmth in winter.
A bear sleeps through the cold winter in a den. This is called ___.|In hibernation, a bear's body slows way down. It can rest all winter, when food is hard to find.
A camel's wide, flat feet help it walk on ___.|Wide, flat feet spread the camel's weight, so its feet do not sink into soft sand.
Which animal has thick white fur that helps it hide and stay warm in snow?|White fur blends in with the snow, and thick fur keeps out the cold. That suits an Arctic fox.
A thick waxy coat on a leaf helps a plant ___.|The waxy coat works like plastic wrap. It keeps water from drying out of the leaf.
Animals with a backbone are called ___.|Vertebrates have a backbone. The small bones down your back are your backbone, so you are a vertebrate too.
Animals without a backbone are called ___.|Invertebrates have no backbone at all. Insects, worms, spiders and snails are all invertebrates.
Which group of animals feeds its babies milk?|Mammal mothers make milk to feed their babies. That is one big way to tell a mammal.
Which animal is a mammal?|A whale breathes air with lungs and feeds its babies milk, so it is a mammal, not a fish.
Which animal is a reptile?|A lizard has dry, scaly skin and breathes with lungs. That makes it a reptile.
Which animal is an amphibian?|A frog starts life in water and later lives on land too. Animals like that are amphibians.
Which animal is an insect?|An ant has six legs and three body parts, like every insect. Spiders have eight legs.
An insect has how many legs?|All insects have six legs. Count an ant's or a beetle's legs and you will find six.
A spider is not an insect because it has ___ legs.|Insects have six legs, but spiders have eight. So a spider belongs to a different animal group.
Which group of animals has feathers and lays eggs?|Birds are the only animals with feathers, and all birds lay eggs.
Fish breathe underwater using their ___.|Gills take oxygen out of the water. That is how fish breathe without coming up for air.
A bat can fly, but it is a ___ because it has fur and feeds its babies milk.|Flying does not make an animal a bird. Bats have fur and feed milk to their babies, like all mammals.
A dolphin is a ___.|A dolphin breathes air through a blowhole and feeds its babies milk, so it is a mammal.
Water from the soil is taken in by a plant's ___.|Roots grow down into the soil. They drink up water and hold the plant in place.
Which part of a plant holds it up and carries water to the leaves?|The stem is like a straw and a pole. It holds the plant up and carries water to the leaves.
Which part of a plant makes food using sunlight?|Leaves are a plant's food makers. They use sunlight, air and water to make food.
The part of a plant that makes seeds is the ___.|Flowers are where seeds are made. After a flower gets pollen, seeds start to grow inside it.
Bees carry a yellow dust from flower to flower. It is called ___.|Pollen is a yellow dust made by flowers. Bees carry it from flower to flower, which helps seeds form.
Seeds can be spread by wind, by water or by ___.|Animals carry seeds in their fur or eat fruit and drop the seeds far away. That spreads the plants.
A dandelion seed floats away on the wind. This helps the plant ___.|The wind carries the dandelion seed far away. That gives the new plant its own space to grow.
Plants need light, water and air. Which of these does a plant NOT need?|Plants need light, water and air to make their own food. Chocolate is a food for people, not plants.
Fossils are the traces of living things from ___.|Fossils come from living things that died long ago, many thousands of years or more before today.
Where would you most likely find a fossil?|Mud and sand bury a living thing and slowly harden into rock. So fossils are found in rock layers.
Which part of an animal is most likely to become a fossil?|Bones are hard, so they last a very long time. Soft parts like skin and fur rot away first.
Scientists who study fossils are called ___.|Paleontologists are scientists who dig up and study fossils to learn about life long ago.
A fossil footprint can show how an animal ___.|A footprint shows the shape of the feet and how far apart the steps were. That tells how it walked.
Which of these animals is extinct, with none alive today?|Woolly mammoths are extinct. We know about them from bones and fossils, but none are alive today.
Fossils of sea shells are found high on a mountain. The place was once ___.|Sea animals live only in the ocean. Finding their shells on a mountain means the sea once covered that land.
Older fossils are usually found in ___ layers of rock.|New layers pile on top of old ones. So the deeper the rock layer, the older the fossil usually is.`,
  'sci_earth 2': `
Water changing from a liquid into a gas is called ___.|Evaporation is liquid water turning into a gas. Heat from the Sun makes the water rise into the air.
Water vapor cooling into tiny drops of water in clouds is called ___.|When water vapor cools, it turns back into tiny drops. That is condensation, and it is how clouds form.
Rain, snow and hail falling from clouds is called ___.|Precipitation is any water falling from clouds, like rain, snow, sleet or hail.
What gives the water cycle the heat it needs to evaporate water?|The Sun heats the oceans, lakes and puddles. That heat turns the water into vapor and starts the cycle.
Where is most of Earth's water found?|Oceans cover most of Earth. They hold almost all of Earth's water, far more than rivers, lakes and clouds.
Water that runs downhill over the ground to rivers and seas is called ___.|Runoff is rain that runs off the ground instead of soaking in. Gravity pulls it downhill to rivers.
After a sunny morning a puddle is gone because its water ___.|The sun warmed the puddle, and its water evaporated into the air as vapor you cannot see.
Drops appear on the outside of a cold glass. They come from water vapor in the ___.|Air has water vapor in it. The cold glass cools the vapor, and it turns into drops on the glass.
Water in the form of a gas in the air is called water ___.|Water vapor is water as a gas. It floats in the air, and you cannot see it.
Snow forms when water in clouds freezes into ___.|When clouds are below freezing, water turns into tiny ice crystals. They stick together and fall as snowflakes.
A raindrop falls from a cloud because ___ pulls it down.|Gravity pulls everything down toward Earth. When raindrops get heavy enough, gravity pulls them out of the cloud.
Tiny pieces of rock mixed with bits of dead plants and animals make ___.|Soil is broken bits of rock mixed with bits of dead plants and animals. That mix helps plants grow.
Rocks are made of one or more ___.|Minerals are the natural building blocks of rocks. A rock can be made of one mineral or many.
Which of these is the hardest mineral?|Diamond is the hardest natural mineral. It can scratch every other mineral, so it is used on cutting tools.
The dark top layer of soil, full of plant food, is the ___.|Topsoil is the top layer. It is dark because it is full of bits of old plants that feed new plants.
The solid rock far under the soil layers is called ___.|Bedrock is the solid rock under all the soil. The soil layers rest on top of it.
Which kind of soil holds water best?|Clay has the tiniest bits, packed very close together. Water gets stuck between them, so clay holds water well.
Which kind of soil lets water drain through quickly?|Sand grains are big with wide spaces between them. Water slips through those spaces quickly.
A scientist uses a ___ to look closely at a rock.|A hand lens makes small things look bigger. It helps a scientist see the tiny grains in a rock.
Sand, silt and clay are tiny pieces of ___.|Sand, silt and clay are rock broken into tiny pieces. Sand is the biggest and clay is the smallest.
Earthworms help soil by ___.|Earthworm tunnels are like tiny hallways. Air and water flow through them down to plant roots.
Wind, water and ice carrying bits of rock and soil away is called ___.|Erosion is wind, water or ice carrying bits of rock and soil away to a new place.
Moving water or wind drops the pieces it carried in a new place. This is called ___.|Deposition means dropping off. When wind or water slows down, it drops the sand and soil it was carrying.
The Grand Canyon was carved mostly by ___.|The Colorado River cut the Grand Canyon. Over a very long time, its water wore away layer after layer of rock.
Plant roots slow down erosion because they ___.|Roots grip the soil like a net. That keeps rain and wind from washing or blowing it away.
Weathering is when rock is slowly ___.|Weathering breaks rock into smaller pieces. Water, ice, wind and plant roots all slowly crack and wear rock down.
Water freezes in a crack in a rock. As it turns to ice it ___.|Water takes up more space when it freezes. The ice pushes on the crack and makes it wider.
A fast river can carry ___ soil and rock than a slow river.|Faster water pushes harder. That push lets a fast river carry more soil and rock than a slow one.
Which can slow erosion on a hillside?|Grass and tree roots hold the soil in place, so rain cannot wash the hillside away as easily.
A glacier is a slow-moving river of ___.|A glacier is a huge sheet of ice. Snow piles up for years, packs into ice, and slowly slides downhill.
Sand dunes in a desert are shaped by ___.|Wind blows sand grains along the desert and piles them up into hills. Those sand hills are dunes.
Resources that can be used again and again, like sunlight and wind, are ___.|Renewable means it comes back again. The Sun keeps shining and the wind keeps blowing.
Coal, oil and natural gas cannot be made again once they are used up, so they are ___ resources.|Coal, oil and gas took a very, very long time to form underground. Once we burn them, they are gone for good.
Which energy source is renewable?|Wind keeps blowing, so it will not run out. Coal, oil and gas are used up once they are burned.
Which of these is a natural resource?|Water is a natural resource because nature makes it, not people. Cars, phones and bikes are made in factories.
Using less and not wasting a resource is called ___.|Conservation means using less and not wasting, so a resource lasts longer. Turning off the tap saves water.
Trees cut for wood can be replaced by planting new ones, so wood can be a ___ resource.|New trees can be planted to replace the ones we cut. That way wood can keep coming back.
Reduce, reuse and ___ are three ways to help the Earth.|Recycling turns old things, like cans and paper, into new things. That saves resources and makes less trash.
Solar panels change sunlight into ___.|Solar panels catch sunlight and turn it into electricity that can light a house.
Dirty air, water or land is called ___.|Pollution is anything that makes the air, water or land dirty. Trash and smoke are kinds of pollution.
The Moon shines because it ___ light from the Sun.|The Moon makes no light of its own. Sunlight bounces off it, so it reflects light from the Sun.
The changing shape of the Moon that we see in the sky is called the Moon's ___.|The Moon's phases are the shapes we see as more or less of its sunny side faces us.
When we can see the whole round face of the Moon lit up, it is a ___ Moon.|At a full Moon, the whole sunlit half faces Earth, so we see a bright, round circle.
When we cannot see the Moon's lit side at all, it is a ___ Moon.|At a new Moon, the sunlit half faces away from Earth. The dark side faces us, so we see nothing.
About how long does the Moon take to go through all its phases?|The Moon goes around Earth about once a month, and it shows all its phases on each trip.
The Moon travels around the ___.|The Moon orbits Earth. Earth's gravity keeps the Moon traveling around and around us.
A Moon that looks like a thin curved slice is a ___ Moon.|A crescent Moon looks like a thin slice because only a sliver of its sunlit side faces us.
Why does the Moon seem to change shape over a month?|The Sun always lights half the Moon. As the Moon goes around Earth, we see more or less of that half.
After a new Moon, the lit part we see gets bigger each night. This is called ___.|Waxing means growing. After a new Moon, we see a little more of the lit side each night.
Which is true about the Moon?|The Moon has no air to breathe. That is why astronauts there wear space suits.
The same side of the Moon always faces ___.|The Moon spins once each time it goes around Earth. So the same side always faces us.
Which planet is closest to the Sun?|Mercury is the first planet from the Sun. Its path around the Sun is the smallest of all.
Earth is the ___ planet from the Sun.|Going out from the Sun, the planets go Mercury, Venus, then Earth. That makes Earth the third planet.
Which is the biggest planet in our solar system?|Jupiter is the biggest planet. More than a thousand Earths could fit inside it.
Which planet has bright rings you can see with a small telescope?|Saturn's rings are made of ice and rock. They shine in sunlight, so even small telescopes can see them.
Which planet is called the Red Planet?|Mars looks red because its ground is covered in rusty red dust.
The four planets closest to the Sun are made mostly of ___.|Mercury, Venus, Earth and Mars are small, rocky planets. You could stand on their hard ground.
Which of these is a gas giant?|Jupiter is huge and made mostly of gas, so it is called a gas giant. Mars, Venus and Earth are rocky.
Which planet comes right after Earth, going away from the Sun?|The order goes Mercury, Venus, Earth, Mars. So Mars is the next planet out after Earth.
Which planet is the farthest from the Sun?|Neptune is the eighth and last planet. It is so far away that it is dark and icy cold.
Pluto is now called a ___ planet.|Pluto is smaller than our Moon and shares its path with many icy objects, so scientists call it a dwarf planet.
Our Sun is a ___.|The Sun is a star, a giant ball of hot glowing gas. It looks big because it is our closest star.
A planet travels around the Sun in a path called ___.|An orbit is a planet's path around the Sun. The Sun's gravity keeps each planet on its path.
How many planets are in our solar system?|There are eight planets: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune.
Which planet is the hottest, with thick clouds that trap heat?|Venus is wrapped in thick, cloudy air that traps the Sun's heat. That makes it hotter than Mercury.`,
  'sci_phys 2': `
The three common states of matter are solid, liquid and ___.|Matter comes in three common states: solid like ice, liquid like water and gas like steam.
Matter that keeps its own shape and size is a ___.|A solid's tiny pieces are packed tight and locked in place, so it keeps its own shape and size.
Matter that takes the shape of its container but keeps its size is a ___.|A liquid's tiny pieces can slide past each other. It pours and takes the container's shape but keeps its size.
Matter that spreads out to fill its whole container is a ___.|A gas's tiny pieces zoom around far apart, so a gas spreads out to fill any container.
When a solid turns into a liquid, it ___.|Heat makes a solid's tiny pieces move faster and break loose. Then the solid melts into a liquid, like ice.
When a liquid turns into a solid, it ___.|Taking heat away slows a liquid's tiny pieces until they lock together. That is freezing, like water into ice.
When a liquid turns into a gas, it ___.|Heat gives a liquid's tiny pieces enough energy to fly off into the air. That is evaporating.
When a gas cools and turns into a liquid, it ___.|When a gas cools, its pieces slow down and come together as drops. That is condensing.
Water freezes at ___.|Water freezes at 0 degrees Celsius, which is 32 degrees Fahrenheit. Below that, puddles turn to ice.
Water boils at ___.|Water boils at 100 degrees Celsius, or 212 degrees Fahrenheit. At that heat, it bubbles and turns into steam.
Anything that has mass and takes up space is called ___.|Matter is anything that has mass and takes up space. Rocks, water and even air are matter.
Which one is NOT matter?|Light has no mass and takes up no space, so it is not matter. Air, water and rocks are matter.
Which of these is a gas?|The air inside a tire is a gas. It spreads out to fill the whole tire.
Mass is the amount of ___ in an object.|Mass is how much matter, or stuff, is in something. A bowling ball has more mass than a balloon.
You can measure mass with a ___.|A balance compares an object with measuring weights until both sides level out. That tells its mass.
You can measure temperature with a ___.|A thermometer shows how hot or cold something is. Thermo means heat, and meter means measure.
A push or a pull is called a ___.|Any push or pull is a force. Forces make things start moving, stop, speed up or turn.
The force that pulls things down toward Earth is ___.|Gravity is the pull that makes things fall. Earth's gravity pulls everything down toward the ground.
The force that slows down things that rub together is ___.|Friction happens when surfaces rub together. It works against motion and slows things down.
Which surface has the most friction?|Rough surfaces rub more, so they have more friction. Sandpaper is very rough, while ice and glass are smooth.
A magnet pulls on objects made of ___.|Magnets pull on iron and things made with iron, like steel. Wood, plastic and glass are not pulled.
Which would a magnet pick up?|Steel is made mostly of iron, so a magnet pulls on a steel paper clip.
Which would a magnet NOT pick up?|Magnets only pull on certain metals, like iron. A plastic button has no iron, so the magnet does not pull it.
Every magnet has two ends called ___.|A magnet's pull is strongest at its two ends, called the north pole and the south pole.
Two north poles of magnets will ___ each other.|Same poles push away from each other. Two north poles always push apart.
The north pole of one magnet and the south pole of another will ___ each other.|Opposite poles pull together. A north pole and a south pole attract each other.
Which force can act without touching an object?|A magnet can pull a paper clip from a short distance away. Kicking, throwing and pulling a rope all need touching.
A ball rolling across grass slows down and stops mostly because of ___.|As the ball rolls, it rubs against the grass. That friction slows it down until it stops.
If the forces on an object are balanced, the object ___.|Balanced forces cancel each other out, like a tie in tug of war. So the motion does not change.
A bigger push makes a ball go ___.|A bigger force makes a bigger change in motion. So a harder push sends the ball faster and farther.
Wheels on a wagon make it easier to move because they ___.|Wheels roll instead of drag. Rolling makes much less friction than sliding, so the wagon moves easily.
A ramp is a kind of simple machine called ___.|A ramp is a flat surface set at a slant. Inclined means slanted, so it is called an inclined plane.
A seesaw is a ___.|A seesaw is a long bar that tips on a turning point in the middle. That makes it a lever.
A knife blade works as a ___.|A knife blade is thin on one edge and thicker at the back. That shape is a wedge, which splits things apart.
A flagpole uses a rope and a wheel called a ___.|A pulley is a wheel with a rope around it. Pulling down on the rope raises the flag up the pole.
A jar lid works like a ___.|A screw is a ramp wrapped around in a spiral. The jar lid's twisting ridges work the same way.
How does a simple machine, like a ramp or a lever, help us?|A simple machine lets you use a smaller push or pull. The load weighs the same, but the job feels easier.
Lever, pulley, wheel and axle, inclined plane, wedge and ___ are the six simple machines.|The six simple machines are the lever, pulley, wheel and axle, inclined plane, wedge and screw.
A doorknob is an example of a ___.|The knob is a big wheel, and the rod inside is the axle. Turning the big knob easily turns the rod.
A crowbar is a ___.|A crowbar is a bar that tips on a turning point. A small push on the long end lifts a heavy load.
A ramp makes it easier to lift a heavy box because you push it over a ___ distance.|Pushing up a long ramp takes less force than lifting straight up. You trade a longer path for an easier push.
The turning point of a lever is called the ___.|The fulcrum is the point a lever turns on, like the middle of a seesaw.
Which one is NOT a simple machine?|A toaster has many parts and runs on electricity. A simple machine has few or no moving parts and no motor.
A bicycle wheel turns on a rod called the ___.|An axle is the rod at the center of a wheel. The wheel spins around it.
Energy of motion is called ___ energy.|Kinetic energy is the energy of anything moving. The faster it moves, the more kinetic energy it has.
A ball held high up has stored energy called ___ energy.|A ball held up high has potential energy. Gravity can pull it down, turning stored energy into motion.
The Sun gives us light and ___.|The Sun gives off light and heat. Its warmth is why a sunny sidewalk feels hot.
A ringing bell gives off ___ energy.|A ringing bell shakes back and forth very fast. Those shakes travel through the air as sound energy.
A cup of hot cocoa warms your hands with ___ energy.|Heat moves from warm things to cooler things. The hot cocoa passes its heat into your cold hands.
A toaster changes electrical energy into ___.|Electricity flows through thin wires in the toaster. The wires get very hot, and that heat toasts the bread.
A light bulb changes electrical energy into light and ___.|Light bulbs make light, but some energy always turns into heat. That is why a bulb feels warm.
Food gives your body ___ energy.|Food stores chemical energy. Your body breaks the food down and uses that energy to move and grow.
Plants use ___ energy to make food.|Plants catch light energy from the Sun with their leaves and use it to make food.
Which one has stored energy?|A stretched rubber band stores energy. Let it go and the stored energy turns into motion.
A wind turbine changes the energy of moving air into ___.|Moving air spins the turbine's blades. A machine inside turns that spinning into electricity.
Which one gives off both light and heat?|Burning wood gives off both light and heat. The Moon only reflects light, and a mirror just bounces it.
Which is an example of kinetic energy?|A running dog is moving, and the energy of motion is kinetic energy. A book on a shelf is not moving.
A battery stores ___ energy.|Chemicals inside a battery store energy. In a circuit, that chemical energy changes into electricity.
A complete path that electricity can flow around is a ___.|A circuit is a complete path, like a circle. Electricity flows from the battery, around the loop and back.
A circuit has to be ___ for a bulb to light.|A closed circuit has no gaps. Electricity can flow all the way around, so the bulb lights.
A switch turns a circuit off by making a ___ in it.|A switch opens a gap in the path. With the loop broken, electricity stops flowing.
Which material lets electricity flow through it?|Copper is a metal, and metals let electricity flow easily. That is why wires are made of copper.
A material that does NOT let electricity flow easily is called ___.|An insulator blocks electricity. Rubber, plastic and wood are insulators.
A material that lets electricity flow easily is a ___.|A conductor lets electricity flow easily, the way metals like copper do.
The plastic around a wire keeps us safe because plastic is a good ___.|Plastic is an insulator, so electricity cannot get through it. The plastic coat keeps the electricity inside the wire.
Which would NOT carry electricity in a circuit?|Rubber is an insulator and blocks electricity. Paper clips, wires and keys are metal, so they carry it.
Which part of a flashlight gives it power?|Batteries store energy that becomes electricity. Without them, the flashlight bulb has no power.
Electricity from a wall outlet can be very ___, so never touch it.|Electricity from a wall outlet is strong enough to badly hurt people, so never poke anything into an outlet.
In a circuit, the wire is like a ___ for the electricity.|Electricity travels along the wire like cars on a road. The wire is its path.
Lightning is a huge spark of ___ electricity.|Lightning is static electricity. Charges build up in storm clouds and then jump in a giant spark.
Rubbing a balloon on your hair can make ___ electricity.|Rubbing moves tiny charges from your hair onto the balloon. That built-up charge is static electricity.
A bulb in a circuit does not light. Which is a good first check?|A bulb only lights if the loop is complete. A loose wire leaves a gap, so check the wires first.`,
  'geo_world 2': `
In the point (4, 2), the first number tells how far to go ___.|In a point, the first number tells how far to go across. You walk along first, then climb up.
In the point (4, 2), the second number tells how far to go ___.|The second number tells how far to go up. Across comes first, then up.
Start at (0, 0). Go 3 across and 2 up. Where are you?|Going 3 across and 2 up lands on (3, 2). Across is always written first, then up.
Start at (0, 0). Go 1 across and 4 up. Where are you?|Going 1 across and 4 up lands on (1, 4). The across number is always written first.
A treasure is at (2, 5). From (0, 0) you go ___.|In (2, 5), the first number, 2, means across, and the second number, 5, means up.
A park is at (3, 4) and a school is at (3, 1). The school is ___ squares south of the park.|Both are 3 across, so only the up number changes. From 4 down to 1 is 3 squares south.
A library is at (1, 2) and a zoo is at (5, 2). The zoo is ___ squares east of the library.|Both are 2 up, so only the across number changes. From 1 to 5 is 4 squares east.
A bank is at (2, 2). Go 3 squares east and 1 square north. Where are you?|East adds to across and north adds to up. 2 plus 3 is 5, and 2 plus 1 is 3.
Which point is farthest to the east: (2, 1), (6, 1), (4, 4) or (1, 6)?|East is to the right, so the biggest across number is farthest east. 6 is the biggest first number.
Which point is farthest north: (1, 2), (4, 6), (5, 3) or (6, 1)?|North is up, so the biggest up number is farthest north. 6 is the biggest second number.
How many squares apart are (1, 1) and (1, 5)?|Both points are 1 across. From 1 up to 5 up is 4 squares.
How many squares apart are (2, 3) and (7, 3)?|Both points are 3 up. From 2 across to 7 across is 5 squares.
Which point is 2 across and 6 up from (0, 0)?|Across comes first and up comes second, so 2 across and 6 up is written (2, 6).
A kite is at (3, 3). Move it 2 squares west. Where is it?|West moves left, so the across number gets smaller. 3 take away 2 is 1, so the kite is at (1, 3).
A boat is at (4, 5). Move it 3 squares south. Where is it?|South moves down, so the up number gets smaller. 5 take away 3 is 2, so the boat is at (4, 2).
A compass rose shows ___.|A compass rose shows north, south, east and west, so you can tell which way to go.
NE on a compass rose stands for ___.|NE is halfway between north and east. The N is for north and the E is for east.
Which direction is between south and west?|Halfway between south and west is southwest. Its name joins the two directions together.
A map scale tells you ___.|A map is much smaller than the real place. The scale tells how much real distance each inch or centimeter stands for.
On a scale where 1 inch equals 10 miles, 3 inches on the map is ___ miles.|Each inch stands for 10 miles. Three inches is 10 plus 10 plus 10, which makes 30 miles.
On a map where 1 centimeter equals 5 kilometers, two towns 4 centimeters apart are ___ kilometers apart.|Each centimeter stands for 5 kilometers. Four centimeters is 4 times 5, which makes 20 kilometers.
On most maps, blue stands for ___.|Most maps color water blue, like a lake or the sea on a sunny day.
A map title tells you ___.|The title is the map's name. It tells you what place or idea the map shows.
A political map shows ___.|Political maps show where countries and states begin and end. Those lines are called borders.
A physical map shows ___.|Physical maps show the land itself, like mountains, valleys, rivers and lakes.
To find how far apart two towns are, use the map ___.|The scale turns map distance into real distance. Measure on the map, then use the scale to find the real miles.
To find out what a map symbol means, check the ___.|The key lists each symbol and what it means, like a tiny tent meaning a campground.
To find which way is north, check the ___.|The compass rose points to north, south, east and west. Its N arrow shows which way is north.
A road map is most useful for ___.|A road map shows highways and streets between towns, so it helps you plan a car trip.
The equator divides Earth into the Northern and ___ Hemispheres.|The equator cuts Earth in half around the middle. The top half is northern and the bottom half is southern.
The imaginary line around the middle of Earth is the ___.|The equator is an imaginary line around Earth's middle, the same distance from the North Pole and the South Pole.
Places near the equator are usually ___.|Near the equator, the Sun shines almost straight down all year, so it is usually hot.
The North Pole is in the ___ Hemisphere.|The North Pole is at the very top of Earth, north of the equator, so it is in the Northern Hemisphere.
The Prime Meridian divides Earth into the Eastern and ___ Hemispheres.|The Prime Meridian runs from pole to pole and splits Earth into an eastern half and a western half.
Most of the United States is in the Northern and ___ Hemispheres.|The United States is north of the equator and west of the Prime Meridian, so it is mostly Northern and Western.
Australia is in the ___ Hemisphere.|Australia lies south of the equator, so it is in the Southern Hemisphere. Its summer comes in December.
Lines of latitude run ___ around Earth.|Latitude lines are rings that circle the globe going east and west, side by side like ladder rungs.
Lines of longitude run from ___.|Longitude lines run from the North Pole to the South Pole, like the slices of an orange.
Latitude tells how far a place is north or south of the ___.|Latitude measures how far north or south a place is, starting from the equator at zero.
Longitude tells how far a place is east or west of the ___.|Longitude measures how far east or west a place is, starting from the Prime Meridian at zero.
The farthest north place on Earth is the ___.|The North Pole is as far north as you can go. Every direction from there is south.
A globe is a ___ model of Earth.|Earth is shaped like a ball, so a round globe shows its true shape best.
Places far from the equator, near the poles, are usually ___.|Near the poles, sunlight comes in at a low slant and spreads out, so those places stay cold.
The usual weather of a place over many years is its ___.|Climate is the weather pattern a place keeps over many years. One rainy day is weather, not climate.
Weather is what the sky is doing today. Climate is ___.|Weather can change in an hour. Climate is the usual weather a place has year after year.
A tropical climate near the equator is ___ all year.|Near the equator, the Sun shines strongly all year, so tropical places stay warm in every season.
A desert climate is ___.|A desert climate gets very little rain or snow all year, so the land stays dry.
A polar climate is ___.|Polar places are near the poles, where the Sun's light is weak and slanted. So they stay very cold.
A tropical rain forest gets ___ rain.|Rain forests are warm, wet places. Rain falls there most days, which helps the thick forest grow.
Which place has a polar climate?|Antarctica surrounds the South Pole. It is covered in ice, so it has a polar climate.
Which place usually has a desert climate?|The Sahara gets very little rain all year, so it has a desert climate.
It is colder near the poles because the Sun's light hits Earth there ___.|Near the poles, sunlight hits at a slant and spreads over more ground, so each spot gets less warmth.
The top of a high mountain is colder because the air there is ___.|High up, the air is thinner and holds less heat. That is why mountaintops can have snow even in summer.
A place near the ocean usually has ___ temperatures than a place far inland.|Oceans warm up and cool down slowly. That keeps nearby places from getting very hot or very cold.
The three main climate zones are tropical, temperate and ___.|Going from the equator to the poles, the zones are tropical, then temperate, then polar.
A temperate climate has ___.|Temperate places sit between the hot tropics and the cold poles, so they get summer, fall, winter and spring.
Most of the United States has a ___ climate.|Most of the United States is between the tropics and the poles, so it has four seasons and a temperate climate.
Mount Everest is the tallest mountain on Earth above sea level. It is in the ___ Mountains.|Mount Everest is in the Himalaya, a giant mountain range in Asia with many of the world's tallest peaks.
The Himalayas are in ___.|The Himalayas run across southern Asia, through countries like Nepal, India and China.
The Andes Mountains run along the west side of ___.|The Andes are the longest mountain range on land. They run all along South America's west coast.
The Alps are a mountain range in ___.|The Alps are in Europe, crossing countries like France, Switzerland, Italy and Austria.
The Nile River flows through ___.|The Nile flows north through Africa into the Mediterranean Sea. It is one of the longest rivers on Earth.
The Amazon River is in ___.|The Amazon River flows across South America, through the giant Amazon rain forest, to the Atlantic Ocean.
The Sahara, the largest hot desert, is in ___.|The Sahara covers much of northern Africa. It is the biggest hot desert on Earth.
The Rocky Mountains are in ___.|The Rocky Mountains run through the western United States and Canada, which are in North America.
The Ganges River flows through ___.|The Ganges begins high in the Himalaya mountains and flows across northern India toward the sea.
The Danube River flows through ___.|The Danube flows across Europe, through many countries, before it reaches the Black Sea.
Mount Kilimanjaro is the tallest mountain in ___.|Mount Kilimanjaro is in Tanzania, in eastern Africa. It is the tallest mountain on the whole continent.
The Great Barrier Reef is off the coast of ___.|The Great Barrier Reef lies off Australia's northeast coast. It is the largest coral reef system on Earth.
Mount Fuji, a famous volcano, is in ___.|Mount Fuji is the tallest mountain in Japan, an island country in Asia. It is a quiet volcano.
The Yangtze River flows through ___.|The Yangtze is the longest river in Asia, and it flows across China from west to east.
The biggest island in the world that is not a continent is ___.|Australia is counted as a continent, so the next biggest, Greenland, is the largest island.
The deepest spot in the ocean is in the Mariana ___.|A trench is a long, deep crack in the ocean floor. The Mariana Trench in the Pacific is the deepest.`,
  'geo_us 1': `
The capital of the United States is ___.|Washington, D.C. is our nation's capital. Congress, the President and the Supreme Court all work there.
How many states are in the United States?|The United States has 50 states, and each one has its own star on the flag.`,
  'sci_life 3': `
All living things are made of tiny building blocks called ___.|Skin, leaves and wood are all made of cells, tiny living building blocks you can see with a microscope.
Which cell part controls what the cell does?|The nucleus is the cell's control center. It holds the instructions that tell the cell what to do.
Which part is found in plant cells but NOT in animal cells?|Plant cells have a stiff cell wall outside the membrane that helps plants stand up. Animal cells have no cell wall.
Which part of a plant cell makes food using sunlight?|Chloroplasts hold green chlorophyll, which traps sunlight so the plant cell can make sugar for food.
The cell membrane ___.|The cell membrane is a thin layer around the cell. It controls what goes in and out, like a gate.
Which tool do scientists use to see cells?|Cells are far too small to see with our eyes alone, so scientists use a microscope to make them look bigger.
The jelly-like liquid that fills a cell is the ___.|Cytoplasm is the jelly-like liquid that fills the cell. The other cell parts sit in it.
Which living thing is made of just one cell?|An amoeba is made of just one cell, yet that single cell can move, eat and divide.
Many similar cells that work together form a ___.|Similar cells working together form a tissue, like muscle tissue made of many muscle cells.
Tissues that work together form an ___.|Different tissues working together form an organ, such as the heart, the stomach or the lungs.
The heart is an example of an ___.|The heart is an organ. It is made of several kinds of tissue working together to pump blood.
Where do new cells come from?|New cells come from other cells dividing. One cell splits in two, which is how bodies grow and heal.
Which part of a cell holds its instructions, called DNA?|The nucleus holds the cell's DNA, the instructions for how the cell grows and works.
All the living and non-living things in one place make up an ___.|An ecosystem is all the living and non-living things in one place, like a pond's fish, plants, water and rocks.
All the deer living in one forest are a ___.|All the deer in one forest are one kind of animal living in one place, so together they are a population.
All the different populations living in one area form a ___.|All the populations living in one area, like the plants, birds and insects of a meadow, form a community.
Parts of an ecosystem that are not alive, like water and sunlight, are ___ factors.|Biotic means living, so abiotic means not living. Water, sunlight, air and rocks are abiotic factors.
Which of these is a living, or biotic, part of an ecosystem?|A mushroom is a fungus, a living thing that grows and feeds, so it is a biotic part of an ecosystem.
Many connected food chains in one ecosystem make a food ___.|Most animals eat more than one thing, so food chains cross and connect. Together they make a food web.
Most of the frogs in a pond die. Over time the number of insects the frogs ate will ___.|With fewer frogs eating them, more insects survive and have young, so the number of insects goes up.
Two animals trying to eat the same food are in ___.|When two animals try to eat the same food, they are in competition, because there is not enough for both.
A clownfish and a sea anemone protect and feed each other. This kind of partnership is ___.|In mutualism, both partners help each other. The anemone shelters the clownfish, and the clownfish cleans and feeds the anemone.
Which ecosystem is hot and dry and gets very little rain?|A desert is the ecosystem that gets very little rain. Many deserts are also very hot in the daytime.
A very cold ecosystem with no trees and frozen ground is the ___.|The tundra is so cold that the ground below stays frozen all year, so trees cannot grow there.
Which is a way that people can harm an ecosystem?|Pollution puts harmful trash, smoke or chemicals into the air, water or soil, which harms the living things there.
Energy in nearly every ecosystem first comes from the ___.|Plants use the Sun's light to make food, and animals eat plants or plant eaters. So energy first comes from the Sun.
A vulture is a scavenger. It eats ___.|A vulture is a scavenger, so it eats dead animals it finds. That helps clean up the ecosystem.
An invasive species can harm an ecosystem because it ___.|An invasive species comes from somewhere else. It competes with native species for food and space and can crowd them out.
Plants make their own food through a process called ___.|Plants make their own food through photosynthesis. "Photo" means light, because the plant uses sunlight to make it.
In photosynthesis, plants use sunlight, water and ___.|In photosynthesis, plants use sunlight, water and carbon dioxide, a gas they take in from the air through their leaves.
During photosynthesis, plants give off ___.|During photosynthesis, plants give off oxygen, the gas that people and animals need to breathe.
The food a plant makes in its leaves is a kind of ___.|The food a plant makes in its leaves is a sugar called glucose. The plant uses it for energy and growth.
The green material in leaves that traps sunlight is ___.|Chlorophyll is the green material in leaves. It traps sunlight, and it is what makes leaves look green.
Leaves take in air through tiny openings called ___.|Stomata are tiny openings, mostly under the leaf. They let carbon dioxide in and let oxygen and water vapor out.
Which part of the plant takes in the water used for photosynthesis?|The roots take in water from the soil. Then tubes in the stem carry it up to the leaves.
A plant kept in the dark for weeks would ___.|Without light, a plant cannot make food or keep its green chlorophyll, so it becomes weak and pale.
Which of these can make food by photosynthesis?|A tree has green leaves full of chlorophyll, so it can make food by photosynthesis. Mushrooms and animals cannot.
Photosynthesis changes light energy into ___ energy stored in food.|Photosynthesis changes light energy into chemical energy, stored in the sugar the plant makes.
Animals depend on photosynthesis because it gives them food and ___.|Photosynthesis makes the food at the start of food chains, and it gives off oxygen, which animals need to breathe.
Which system carries blood around the body?|The circulatory system is the heart, blood and blood vessels. The heart pumps blood through them around the body.
Which system breaks down the food you eat?|The digestive system, from mouth to stomach to intestines, breaks food down into nutrients the body can use.
The brain, spinal cord and nerves make up the ___ system.|The brain, spinal cord and nerves make up the nervous system. They send messages all through the body.
Your bones make up the ___ system.|Your bones make up the skeletal system. It holds you up, protects your organs and works with muscles to move you.
Which organs bring oxygen into the body?|The lungs bring air into the body. Oxygen passes from them into the blood.
The job of the heart is to ___.|The heart is a strong muscle whose job is to pump blood. Each beat pushes blood around the body.
Muscles that pull on bones help the body ___.|Muscles pull on bones, and bones bend at joints, so muscles help the body move.
Most nutrients from food pass into the blood in the ___.|Most nutrients pass into the blood in the small intestine, a long coiled tube with a huge inner surface.
The kidneys ___.|The kidneys filter waste out of the blood. The waste leaves the body in urine.
The skin is the ___ organ of the body.|The skin is the largest organ of the body. It covers you all over and protects everything inside.
Which tubes carry blood away from the heart?|Arteries carry blood away from the heart, and veins bring it back. Arteries and away both start with A.
The ribs protect the ___.|The ribs form a bony cage around the chest, so they protect the heart and lungs.
Tiny air sacs in the lungs let oxygen pass into the ___.|Tiny air sacs in the lungs have very thin walls, so oxygen passes through them into the blood.
A trait you get from your parents is called ___.|A trait you get from your parents is inherited. It is passed down in the genes they gave you.
Which trait is inherited?|Eye color is inherited. It comes from genes passed down from your parents, not from practice.
Which is a learned behavior?|Riding a bike is a learned behavior. Nobody is born knowing how; you learn it by practicing.
The instructions for traits are carried in ___.|Genes carry the instructions for traits. They are made of DNA and passed from parents to young.
A baby gets genes from ___ of its parents.|A baby gets genes from both of its parents, about half from each.
Can a scar from a cut be passed on to a child?|No. A scar comes from an injury, not from genes, so it cannot be passed on to a child.
Identical twins have almost exactly the same ___.|Identical twins start as one cell that splits into two babies, so they have almost exactly the same genes.
Which of these did a lion cub get from its parents?|Fur color comes from genes, so the cub got its golden fur from its parents. Scars and tricks are not inherited.
Members of one kind of animal are not all exactly alike. This is called ___.|Members of one kind of animal are not all exactly alike. Those differences, like size or color, are called variation.`,
  'sci_earth 3': `
Earth's outer shell is broken into huge slabs called ___ plates.|Earth's outer shell is broken into huge slabs called tectonic plates. They fit together like giant puzzle pieces.
Earth's plates move slowly, a few ___ each year.|Plates move a few centimeters each year, about as fast as your fingernails grow.
Earthquakes happen most often where plates ___.|Earthquakes happen most where plates meet and rub or push. Rock gets stuck, then suddenly slips and shakes the ground.
Mountains can form where two plates push together. This is a ___ boundary.|Converge means come together. At a convergent boundary, plates push together, and the crumpled crust can rise into mountains.
Where plates pull apart, the boundary is called ___.|Diverge means move apart. Where plates pull apart, the boundary is divergent, and melted rock rises to fill the gap.
The San Andreas Fault in California is where two plates ___.|At the San Andreas Fault, two plates slide past each other sideways. That is called a transform boundary.
Most volcanoes form near plate ___.|Most volcanoes form near plate boundaries, where cracks in the crust let melted rock rise to the surface.
The Ring of Fire, with many volcanoes and earthquakes, circles the ___ Ocean.|The Ring of Fire circles the Pacific Ocean, where many plate edges meet, so volcanoes and earthquakes are common there.
Earth's layers from outside to inside are crust, mantle, outer core and ___.|From outside to inside, Earth's layers are crust, mantle, outer core and inner core, a solid metal ball at the center.
Which layer of Earth is the thinnest?|The crust is the thinnest layer. Compared to the whole Earth, it is as thin as an apple's skin.
Which layer of Earth is the thickest?|The mantle is the thickest layer, almost 2,900 kilometers deep. It holds most of Earth's rock.
The outer core is made of hot, liquid ___.|The outer core is hot liquid metal, mostly iron and nickel. Its flowing helps make Earth's magnetic field.
Scientists use a ___ to record earthquakes.|"Seismo" means shaking. A seismograph records earthquake waves as wiggly lines that show how strong the shaking was.
The spot on the ground right above where an earthquake starts is the ___.|An earthquake starts underground. The epicenter is the spot on the ground right above where it starts.
Long ago the continents were joined in one huge landmass called ___.|Long ago the continents were joined in one landmass called Pangaea. The moving plates slowly split it apart.
Melted rock that flows out of a volcano onto the ground is called ___.|Melted rock is called lava once it flows out of a volcano onto the ground. Underground, it is called magma.
Rock that forms when melted rock cools and hardens is ___.|Igneous rock forms when melted rock cools and hardens. "Igneous" comes from a Latin word for fire.
Rock that forms when layers of sediment are pressed together is ___.|Sedimentary rock forms when layers of sand, mud and bits of shell are pressed and cemented together over a long time.
Rock that is changed by heat and pressure is ___.|Metamorphic rock is rock changed by heat and pressure. "Metamorphic" means changed in form.
Granite is one kind of ___ rock.|Granite forms when magma cools slowly deep underground, so it is an igneous rock with large, easy-to-see crystals.
Limestone is a ___ rock.|Limestone is a sedimentary rock. It often forms from shells and skeletons of sea creatures pressed together in layers.
Marble forms from limestone that is squeezed and heated deep down, so it is ___.|Marble is limestone changed by heat and pressure deep underground, so it is a metamorphic rock.
Which kind of rock most often holds fossils?|Sedimentary rock forms in layers of mud and sand that gently bury plants and animals, so it most often holds fossils.
Melted rock that is still underground is called ___.|Melted rock that is still underground is magma. When it reaches the surface, it is called lava.
Layers of sediment get squeezed together by the weight above them. This is called ___.|The weight of upper layers squeezes the lower ones tighter. This squeezing is called compaction.
Any rock can slowly become any other kind of rock. This is the rock ___.|Rocks keep changing from one kind to another, over and over, like a loop. That is the rock cycle.
Which process breaks rock down into sediment?|Weathering breaks rock down into sediment. Rain, ice, wind and plant roots slowly crack and wear rock into small pieces.
Sand and mud carried by a river and dropped at its mouth are called ___.|Sand and mud carried by a river are sediment. The river slows at its mouth and drops them there.
Melted rock that cools slowly deep underground forms ___ crystals.|Melted rock that cools slowly gives crystals a long time to grow, so it forms large crystals.
Rock layers in a canyon wall were laid down one on top of another from mud and sand. They are ___ rock.|Rock laid down in layers from mud and sand is sedimentary rock. That is why canyon walls look striped.
The layer of air nearest the ground is the ___.|The troposphere is the layer of air nearest the ground. We live in it, and most clouds float there.
Almost all weather happens in the ___.|Almost all weather happens in the troposphere, because that layer holds nearly all the air's water vapor.
The ozone layer is found in the ___.|The ozone layer is in the stratosphere, the layer just above the troposphere where weather happens.
The ozone layer protects us from the Sun's harmful ___ rays.|The ozone layer absorbs much of the Sun's ultraviolet rays, the same rays that cause sunburn.
Most of the air around us is ___.|Most of the air, about 78 percent, is nitrogen. Oxygen is only about one fifth.
About one fifth of the air is ___.|About one fifth of the air is oxygen, the gas we breathe. Most of the rest is nitrogen.
As you climb a tall mountain, the air gets ___.|Higher up, there is less air pressing down, so the air gets thinner. Climbers may need extra oxygen.
Air pressure is greatest ___.|Air pressure is greatest at sea level, because the most air is stacked above you there, pressing down.
A barometer measures ___.|A barometer measures air pressure. Falling pressure often means stormy weather is coming.
Which layer is the highest, where the air is very thin and fades into space?|The exosphere is the highest layer. Its air is so thin that it slowly fades into space.
Gases such as carbon dioxide trap heat near Earth. This is called the ___ effect.|Carbon dioxide and some other gases trap heat near Earth, like glass in a greenhouse. That is the greenhouse effect.
In the troposphere, the temperature ___ as you go higher.|In the troposphere, the air gets colder as you go higher, because the ground warms the air from below.
The colorful lights called auroras glow in the upper atmosphere, in the ___.|Auroras glow high up in the thermosphere, where particles from the Sun make the thin air give off light.
Light from the Sun takes about ___ to reach Earth.|Light is very fast, but the Sun is about 150 million kilometers away, so sunlight takes about 8 minutes to reach us.
About how many Earths could fit side by side across the Sun?|The Sun is about 109 times wider than Earth, so about 100 Earths could fit side by side across it.
One astronomical unit (AU) is the distance from ___.|One astronomical unit is the distance from Earth to the Sun, about 150 million kilometers. It helps measure the solar system.
A light-year is a measure of ___.|A light-year is a distance, not a time. It is how far light travels in one year, nearly 10 trillion kilometers.
Which planet has the longest year?|Neptune is the farthest planet from the Sun, so it has the longest path and the longest year, about 165 Earth years.
Which is the largest object in our solar system?|The Sun is the largest object in our solar system. It is about ten times wider than Jupiter, the biggest planet.
The belt of rocky pieces between Mars and Jupiter is the ___ belt.|The asteroid belt lies between Mars and Jupiter. It holds millions of rocky pieces called asteroids.
The tail of a comet always points ___.|Sunlight and the solar wind push a comet's gas and dust outward, so the tail always points away from the Sun.
Which one is closest to Earth?|The Moon is about 384,000 kilometers away. That is much closer than the Sun or any planet.
Jupiter's Great Red Spot is a giant ___.|Jupiter's Great Red Spot is a giant storm, wider than Earth, that has swirled for hundreds of years.
Which planet spins on its side?|Uranus is tilted so far that it spins on its side, rolling around the Sun like a ball.
Which planet has the shortest year?|Mercury is closest to the Sun, so it has the shortest path and the shortest year, about 88 Earth days.
Which is made of ice, dust and rock and grows a glowing tail near the Sun?|A comet is made of ice, dust and rock. Near the Sun, its ice turns to gas and forms a glowing tail.
Which of these is a rocky planet?|Mars is a rocky planet, like Mercury, Venus and Earth. The outer planets are giants made mostly of gas and ice.
The Sun holds about ___ of all the mass in our solar system.|The Sun holds about 99 percent of all the mass in our solar system. Everything else together is tiny next to it.
Earth spins once on its axis about every ___.|Earth spins once on its axis about every 24 hours. That one spin gives us one day and one night.
Earth travels once around the Sun in about ___.|Earth travels once around the Sun in about 365 days. That trip is one year.
Day and night are caused by Earth's ___.|Day and night are caused by Earth's rotation. As Earth spins, your side turns toward the Sun, then away.
The seasons are caused mainly by Earth's ___ as it travels around the Sun.|The seasons come mainly from Earth's tilt. The half tipped toward the Sun gets more direct sunlight and has summer.
Earth's axis is tilted about ___ degrees.|Earth's axis is tilted about 23.5 degrees. The tilt keeps pointing the same way all year, which gives us seasons.
When it is summer in the Northern Hemisphere, it is ___ in the Southern Hemisphere.|Earth's tilt tips one hemisphere toward the Sun while the other tips away. So northern summer is southern winter.
Earth spins in one direction, so the Sun seems to rise in the ___.|Earth spins from west to east, so the Sun seems to rise in the east and set in the west.
A year is about 365 and a quarter days, so every four years we add a ___.|Four extra quarter days add up to one whole day, so every four years we add a leap day, February 29.
A solar eclipse happens when the ___ passes between Earth and the Sun.|In a solar eclipse, the Moon passes between Earth and the Sun and blocks the Sun's light.
A lunar eclipse happens when Earth is between the Sun and the ___.|In a lunar eclipse, Earth is between the Sun and the Moon, so Earth's shadow falls on the Moon.
Summer days are longer because Earth's tilt points your half of the world ___ the Sun.|In summer, Earth's tilt points your half of the world toward the Sun, so the Sun stays up longer each day.
Near the equator, day and night are about the same length ___.|Near the equator, the tilt changes daylight very little, so day and night are about 12 hours each all year.
The Sun is at its highest point in the sky around ___.|The Sun climbs until midday, around noon, when it is highest in the sky. Then it sinks toward the west.
Earth's path around the Sun is called its ___.|Earth's path around the Sun is its orbit. The Sun's gravity keeps Earth moving along it.
The imaginary line Earth spins around is its ___.|Earth spins around an imaginary line called its axis, which runs through the North and South Poles.`,
  'sci_phys 3': `
Salt stirred into water until it seems to disappear makes a ___.|Salt stirred into water breaks into bits too small to see and spreads evenly, so it makes a solution.
In salt water, the salt is the solute and the water is the ___.|In salt water, the water is the solvent, the part that does the dissolving. The salt is the solute.
Sand mixed in water can be separated by ___.|Sand does not dissolve, so filtering works. The water passes through the filter and the sand stays behind.
Iron filings mixed with sand can be separated with a ___.|Iron is magnetic and sand is not, so a magnet pulls the iron filings out.
Which one is a mixture?|Trail mix is a mixture. Its nuts, raisins and seeds are mixed together, but each one stays the same.
Which one is a solution?|Sugar dissolved in tea is a solution. The sugar spreads evenly through the tea and does not settle out.
To get salt back out of salt water, you can let the water ___.|Let the water evaporate. The water goes into the air as vapor, and the salt stays behind.
The parts of a mixture can be ___.|The parts of a mixture can be separated without making anything new, because each part keeps its own properties.
Oil floats on water because it is ___.|Oil floats on water because it is less dense. A cup of oil has less mass than a cup of water.
Which helps sugar dissolve faster in water?|Stirring helps sugar dissolve faster, because it keeps bringing fresh water up against the sugar.
Air is a mixture of ___.|Air is a mixture of gases, mostly nitrogen and oxygen, with small amounts of others like argon and carbon dioxide.
Which is a pure substance?|Distilled water is a pure substance. Boiling it and cooling the steam removes salts and dirt, leaving only water.
Sugar dissolves faster in hot water than in cold water because heat ___.|Heat speeds up the tiny particles of water, so they bump into the sugar more often and pull it apart faster.
Which is a physical change?|Ice melting is a physical change. It is still water, just in liquid form, and it can freeze again.
Which is a chemical change?|Wood burning is a chemical change. It makes new substances, like ash, smoke and gases, that cannot turn back into wood.
A new substance is made in a ___ change.|In a chemical change, the tiny particles rearrange to make a new substance, like rust forming on iron.
Which is a sign of a chemical change?|A new color and gas bubbles are signs of a chemical change, because they show that a new substance formed.
Rusting iron is a ___.|Rusting iron is a chemical change. Iron joins with oxygen and water to make rust, a new substance.
Cutting paper into pieces is a ___.|Cutting paper is a physical change. Each small piece is still paper, just a different size.
Baking cake batter makes new substances. It is a ___ change.|Baking turns batter into cake, with new substances that cannot be unbaked, so it is a chemical change.
Water boiling into steam is a ___ change because it is still water.|Steam is still water, just as a gas, and it can cool back into liquid. So boiling is a physical change.
Which one can be undone easily?|Freezing water can be undone easily. Just warm the ice and it melts back into water.
An apple slice turning brown is a ___ change.|When a cut apple meets the air, oxygen reacts with it and makes new brown substances. That is a chemical change.
Baking soda mixed with vinegar makes bubbles of new gas. This is a ___ change.|Baking soda and vinegar react to make a new gas, carbon dioxide. A new substance means a chemical change.
Crushing a can is a ___ change.|A crushed can is still the same metal, just a new shape, so crushing it is a physical change.
Dissolving sugar in water is a ___ change.|Dissolved sugar is still sugar. You can get it back by letting the water evaporate, so dissolving is a physical change.
Which one is NOT a physical change?|Bread toasting is not a physical change. Heat makes new brown substances, so it is a chemical change.
When matter changes state, it ___.|When matter changes state, it is still the same kind of matter. Ice, liquid water and steam are all water.
The Moon's gravity is ___ than Earth's.|The Moon has much less mass than Earth, so its gravity is weaker, about one sixth as strong.
On the Moon you would weigh ___ than on Earth.|The Moon's gravity is weaker, so you would weigh less there, about one sixth of your weight on Earth.
Your mass is the same on the Moon because mass is the amount of ___ in you.|Mass is the amount of matter in you. Going to the Moon does not change how much of you there is.
Weight is a measure of the pull of ___ on an object.|Weight measures the pull of gravity on an object. More pull means more weight.
Gravity pulls objects ___.|Gravity pulls objects toward the center of Earth. That is why things fall down everywhere on the globe.
A feather and a hammer dropped together on the airless Moon will ___.|With no air on the Moon to slow the feather, gravity pulls both equally, so they land at the same time.
The more mass an object has, the ___ its gravity.|The more mass an object has, the stronger its gravity. That is why Earth pulls harder than the Moon.
The farther apart two objects are, the ___ the pull of gravity between them.|Gravity gets weaker as objects get farther apart. That is why faraway stars barely pull on us.
What keeps the Moon traveling around Earth?|Gravity keeps the Moon traveling around Earth. Earth's pull bends the Moon's path into an orbit.
The Sun's gravity keeps the planets ___.|The Sun's gravity keeps the planets in their orbits. Without it, they would fly off in straight lines.
Weight is measured in units called ___.|Weight is a force, so it is measured in newtons, named after the scientist Isaac Newton.
A crumpled paper falls faster than a flat sheet because of less ___.|A crumpled paper has less surface pushing against the air, so it meets less air resistance and falls faster.
Astronauts seem to float in orbit because they are ___.|Astronauts in orbit are falling around Earth. They move sideways so fast that they keep missing the ground, so they float.
Heat always flows from ___.|Heat always flows from hot things to cold things. That is why a cold drink warms up in a hot room.
Heat moving through a solid by touch is called ___.|Conduction is heat moving through a solid by touch, as fast-moving particles bump into their neighbors.
Heat moving in liquids and gases as they flow is called ___.|Convection is heat carried by moving liquids and gases. Warm parts rise, cool parts sink, and they flow in circles.
Heat from the Sun reaches Earth through space by ___.|Space is nearly empty, with nothing to carry heat by touch or flow, so the Sun's heat reaches Earth by radiation.
A metal spoon left in hot soup gets hot by ___.|The spoon touches the hot soup, and metal passes heat along well, so it gets hot by conduction.
Which material is the best insulator?|Foam is full of trapped air pockets that slow heat down, so it is the best insulator. Metals let heat through easily.
Which is a good conductor of heat?|Metal is a good conductor of heat. That is why pots are metal and their handles are often wood or plastic.
A hot air balloon rises because warm air is ___.|Warm air spreads out and is less dense than the cooler air around it, so the balloon rises.
At the top of a hill, a roller coaster has the most ___ energy.|At the top of the hill, the coaster is highest, so it has the most potential, or stored, energy.
At the bottom of a hill, a roller coaster has the most ___ energy.|At the bottom, the coaster moves fastest, so it has the most kinetic energy, the energy of motion.
Energy cannot be created or destroyed. It can only ___.|Energy cannot be created or destroyed. It can only change from one form to another, like light into heat.
Rubbing your hands together changes motion energy into ___.|Rubbing your hands makes friction, which changes motion energy into heat. That is why your hands feel warm.
A solar cell changes light into ___.|A solar cell changes light into electrical energy. That is how solar panels power homes and calculators.
Most of the energy an old-style light bulb uses is wasted as ___.|An old-style bulb makes light by heating a thin wire until it glows, so most of its energy is wasted as heat.
A fan changes electrical energy into ___.|A fan's motor changes electrical energy into motion, which spins the blades and moves the air.
The highest point of a wave is the ___.|The highest point of a wave is the crest, like the top of a hill.
The lowest point of a wave is the ___.|The lowest point of a wave is the trough, the dip between two crests.
The distance from one crest to the next crest is the ___.|The wavelength is the distance from one crest to the next crest, the length of one full wave.
Sound cannot travel through ___.|Sound is a vibration passed from particle to particle, so it cannot travel through empty space, where there are none.
Which can travel through empty space?|Light can travel through empty space. That is how sunlight and starlight reach us.
A higher pitch means the sound wave has a higher ___.|A higher pitch means a higher frequency. The waves come faster, with more vibrations each second.
The loudness of a sound depends on the wave's ___.|Loudness depends on the wave's amplitude, how big the vibration is. Bigger amplitude means a louder sound.
Light bouncing off a surface is called ___.|Light bouncing off a surface is reflection. A mirror reflects light so well that you can see yourself.
Light bending as it passes from air into water is called ___.|Light bends when it passes from air into water because it changes speed. That bending is refraction.
A straw looks bent in a glass of water because of ___.|Light from the straw bends as it leaves the water, so the straw looks broken. That is refraction.
Sound travels fastest through ___.|Particles in a solid are packed tightly, so they pass vibrations along quickly. Sound travels fastest through a solid.
An echo is a sound that has ___.|An echo is a sound that has bounced back off a hard surface, like a cliff or a wall.
A rainbow shows that white light is made of ___.|A rainbow shows that white light is made of many colors. Raindrops bend each color a different amount and spread them out.
A red apple looks red because it ___ red light.|A red apple reflects red light into your eyes and absorbs the other colors, so it looks red.
Waves carry ___ from place to place.|Waves carry energy from place to place. The water in an ocean wave mostly moves up and down, not along.
Radio waves, microwaves and visible light are all ___ waves.|Radio waves, microwaves and visible light are all electromagnetic waves. They can travel through empty space at the speed of light.
Earthquake waves are called ___ waves.|Earthquake waves are called seismic waves. "Seismic" comes from a Greek word for shaking.`,
  'geo_us 2': `
The Statue of Liberty stands in the harbor of ___.|The Statue of Liberty stands on Liberty Island in New York Harbor. It greeted ships arriving from across the ocean.
The Grand Canyon is mostly in ___.|The Grand Canyon is mostly in Arizona. The Colorado River carved it over a very, very long time.
Mount Rushmore, with four presidents carved in rock, is in ___.|Mount Rushmore is in the Black Hills of South Dakota. Four presidents' faces are carved into its granite.
The Golden Gate Bridge is in ___.|The Golden Gate Bridge is in California. It crosses the strait where San Francisco Bay meets the Pacific Ocean.
The Gateway Arch is in ___.|The Gateway Arch is in St. Louis, Missouri, beside the Mississippi River. It honors the city as a gateway to the West.
Old Faithful, a famous geyser, is in ___ National Park.|Old Faithful is in Yellowstone National Park. Water heated deep underground builds up pressure and erupts again and again.
The Liberty Bell is in ___.|The Liberty Bell is in Philadelphia, near Independence Hall, where the Declaration of Independence was signed.
The Space Needle is in ___.|The Space Needle is in Seattle, Washington. It was built for the World's Fair held there in 1962.
Niagara Falls is on the border between New York and ___.|Niagara Falls lies on the Niagara River, which forms the border between New York and Canada.
The Alamo is in ___.|The Alamo is in San Antonio, Texas. It is an old mission where a famous battle was fought in 1836.
Denali (also called Mount McKinley), the highest mountain in North America, is in ___.|Denali, also called Mount McKinley, is in Alaska. It rises over 20,000 feet, higher than any other peak in North America.
The Everglades, a huge wetland, are in ___.|The Everglades are in southern Florida. Warm weather and slow-moving water make a huge, grassy wetland.
The White House is in ___.|The White House is in Washington, D.C., the nation's capital, because it is where the President lives and works.
Crater Lake, the deepest lake in the United States, is in ___.|Crater Lake is in Oregon. It fills the bowl of a collapsed volcano and is nearly 2,000 feet deep.
Mount St. Helens is a volcano in ___.|Mount St. Helens is in Washington, in the Cascade Range. It erupted in 1980.
Death Valley, one of the hottest places on Earth, is mostly in ___.|Death Valley is mostly in California. It sits low, below sea level, between mountains that block rain, so it gets very hot.
Lake Michigan is the only Great Lake entirely inside the ___.|Lake Michigan is the only Great Lake entirely inside the United States. The other four are shared with Canada.
Which is the biggest of the Great Lakes?|Lake Superior is the biggest Great Lake. By area, it is the largest freshwater lake on Earth.
Cape Canaveral, where rockets are launched, is in ___.|Cape Canaveral is on Florida's east coast. Rockets launch east over the ocean and get a boost from Earth's spin.
The Mississippi River flows into the ___.|The Mississippi River flows south into the Gulf of Mexico, also called the Gulf of America, near New Orleans.
The Mississippi River flows mostly from north to ___.|The Mississippi flows mostly from north to south, downhill from Minnesota to the Gulf of Mexico, also called the Gulf of America.
The Colorado River carved the ___.|Over a very, very long time, the Colorado River cut down through layers of rock and carved the Grand Canyon.
The Ohio River flows into the ___ River.|The Ohio River flows into the Mississippi River at Cairo, Illinois. It is one of the Mississippi's biggest tributaries.
The Hudson River runs through ___.|The Hudson River runs through New York, from the Adirondack Mountains down to New York City.
The Rio Grande forms part of the border between Texas and ___.|The Rio Grande forms the long border between Texas and Mexico, with Texas on the north bank and Mexico on the south.
The Columbia River flows through the Pacific ___.|The Columbia River flows through the Pacific Northwest, through Washington and along the Oregon border to the Pacific Ocean.
The Missouri River flows into the ___ River.|The Missouri River flows into the Mississippi River near St. Louis. It is the longest river in the United States.
The Great Lakes are in the northern United States, next to ___.|The Great Lakes sit along the border with Canada. Four of the five are shared by both countries.
The Great Salt Lake is in ___.|The Great Salt Lake is in northern Utah. Its water has no way out to the sea, so salt builds up.
The Great Plains are mostly ___.|The Great Plains are mostly flat grassland, too dry for many trees. Today much of it is farms and ranches.
A river that flows into a bigger river is called a ___.|A river that flows into a bigger river is a tributary, like the Missouri River flowing into the Mississippi.
Where a river meets the sea and spreads out, it often builds a ___.|Where a river meets the sea, it slows and drops sediment that spreads out into a delta, often shaped like a fan.
The Appalachian Mountains run through the ___ part of the United States.|The Appalachian Mountains run through the eastern United States, from Maine down to Alabama.
The Rocky Mountains are in the ___ part of the United States.|The Rocky Mountains are in the western United States, stretching from Canada down to New Mexico.
The Sierra Nevada mountains are in ___.|The Sierra Nevada mountains run along eastern California. Their name is Spanish for "snowy mountain range."
Which mountain range is older, with lower and rounder peaks worn down over time?|The Appalachian Mountains are very old. Wind, rain and ice have slowly worn them into low, rounded peaks.
The Cascade Range, with volcanoes like Mount St. Helens, is in the ___.|The Cascade Range runs through the Pacific Northwest, in Washington, Oregon and northern California.
The Appalachian Mountains stretch from Canada south to ___.|The Appalachian Mountains stretch from Canada south to Alabama, where their last low hills fade into flatter land.
Which is the tallest mountain in the United States?|Denali, also called Mount McKinley, is the tallest mountain in the United States, rising over 20,000 feet in Alaska.
The long mountain chain down the western side of North America, with peaks over 14,000 feet, is the ___.|The Rocky Mountains run down western North America from Canada to New Mexico, with many peaks over 14,000 feet.
The ___ Mountains are in the northeast of the United States and include Mount Washington.|The White Mountains are in New Hampshire, in the northeast. Mount Washington, their tallest peak, is famous for strong winds.
Mount Whitney, the highest peak in the lower 48 states, is in the ___ mountains.|Mount Whitney is in California's Sierra Nevada mountains. At about 14,500 feet, it is the highest peak in the lower 48 states.
Mauna Loa and Kilauea are volcanoes in ___.|Mauna Loa and Kilauea are volcanoes in Hawaii. Volcanoes rising from the Pacific Ocean floor built the Hawaiian islands.
The lower 48 states have ___ main time zones.|The lower 48 states have four main time zones: Eastern, Central, Mountain and Pacific.
Which is the easternmost main time zone of the lower 48 states?|Eastern Time is the easternmost main zone of the lower 48 states. The Sun rises there first, so its clocks run ahead.
When it is noon in New York (Eastern), it is ___ in Chicago (Central).|Chicago is one zone west of New York, and going west, clocks go back one hour. So noon becomes 11 a.m.
When it is 3 p.m. in Eastern Time, it is ___ in Pacific Time.|Pacific Time is three hours behind Eastern Time, so 3 p.m. Eastern is noon in Pacific Time.
Going west across time zones, the clock time gets ___.|Going west, clock time gets earlier, because the Sun reaches places farther west later in the day.
Going east across time zones, the clock time gets ___.|Going east, clock time gets later, because the Sun reaches places farther east earlier in the day.
Time zones exist because Earth ___.|Time zones exist because Earth spins. Sunlight sweeps from east to west, so noon comes at different times in different places.
Los Angeles is in the ___ time zone.|Los Angeles is on the West Coast, along the Pacific Ocean, so it is in the Pacific time zone.
Chicago is in the ___ time zone.|Chicago is in the middle part of the country, so it is in the Central time zone.
Denver is in the ___ time zone.|Denver sits beside the Rocky Mountains, so it is in the Mountain time zone.
New York City is in the ___ time zone.|New York City is on the East Coast, so it is in the Eastern time zone.
When it is 9 a.m. in Pacific Time, it is ___ in Mountain Time.|Mountain Time is one hour ahead of Pacific Time, so 9 a.m. Pacific is 10 a.m. Mountain.
A game starts at 8 p.m. Eastern Time. A fan in the Central time zone should tune in at ___.|Central Time is one hour behind Eastern Time, so an 8 p.m. Eastern game starts at 7 p.m. Central.
Earth is divided into about ___ main time zones.|Earth turns once in 24 hours, so it is divided into about 24 main time zones, one for each hour.
Each time zone is about ___ wide in clock time.|There are about 24 zones around Earth and 24 hours in a day, so each zone is about one hour wide.
Pacific Time is ___ hours behind Eastern Time.|Going west from Eastern, you pass Central, Mountain, then Pacific, one hour each, so Pacific Time is 3 hours behind.
How many hours ahead of Pacific Time is Mountain Time?|Mountain Time is one zone east of Pacific Time, so it is 1 hour ahead.`,
  'civ 2': `
The three branches of the United States government are legislative, executive and ___.|The three branches are legislative, executive and judicial. The judicial branch, the courts, decides what laws mean.
Congress makes the laws. It is part of the ___ branch.|Congress makes the laws, so it is the legislative branch. "Legislate" means to make laws.
The President leads the ___ branch.|The President leads the executive branch, which carries out and enforces the laws.
Courts and judges are part of the ___ branch.|Courts and judges are part of the judicial branch. "Judicial" comes from the same root as "judge."
Which branch decides what laws mean and whether they were broken?|The judicial branch, the courts, decides what laws mean and whether they were broken.
Which branch carries out and enforces the laws?|The executive branch carries out and enforces the laws. It is led by the President.
Congress has two parts, the Senate and the ___.|Congress has two parts, the Senate and the House of Representatives. Together they make the nation's laws.
How many senators does each state have?|Each state has two senators, whatever its size. In the House, states with more people get more members.
The highest court in the United States is the ___.|The Supreme Court is the highest court in the United States. Its decisions are final for all other courts.
Each branch can limit the power of the others. This idea is called ___.|Checks and balances lets each branch limit the others, so no single branch gets too much power.
A President can say no to a bill by using a ___.|A President can say no to a bill with a veto. Congress can still pass it with a two-thirds vote.
A proposed law is called a ___.|A proposed law is called a bill. It usually becomes a law after Congress passes it and the President signs it.
The leader of a state government is a ___.|The leader of a state government is a governor, elected by the people of that state.
The leader of a city or town is a ___.|The leader of a city or town is a mayor. Mayors help run local services like parks and police.
A government in which people choose their leaders by voting is a ___.|In a democracy, the people choose their leaders by voting. "Democracy" means rule by the people.
In a republic, the people choose ___ to make decisions for them.|In a republic, people elect representatives to make decisions and laws for them. The United States is a republic.
Congress meets in the Capitol building in ___.|Congress meets in the Capitol building in Washington, D.C., the nation's capital, where the national government works.
The Constitution is the ___ of the United States.|The Constitution is the supreme law of the land. Every other law in the country must follow it.
The first words of the Constitution are "We the ___."|The Constitution begins "We the People," showing that the government's power comes from the people.
A change added to the Constitution is called ___.|A change added to the Constitution is an amendment. "Amend" means to change or improve.
The first ten amendments are called the ___.|The first ten amendments are the Bill of Rights. They list basic freedoms the government must protect.
The Bill of Rights protects the rights of ___.|The Bill of Rights protects the rights of the people, all of them, not just leaders.
The Constitution was written in the year ___.|The Constitution was written in 1787 in Philadelphia. It is still the plan for our government today.
The Declaration of Independence said the colonies were free from ___ rule.|The Declaration of Independence said the thirteen colonies were free from British rule, under the king of Great Britain.
The Declaration of Independence was adopted in ___.|The Declaration of Independence was adopted on July 4, 1776. That is why the Fourth of July is our national birthday.
The delegates met in ___ to write the Constitution.|The delegates met in Philadelphia, at Independence Hall, to write the Constitution in 1787.
A constitution is a set of basic ___ for how a government works.|A constitution is a set of basic rules for how a government works and what powers it has.
The Preamble is the ___ of the Constitution.|The Preamble is the introduction of the Constitution. It explains the goals of the government that follows.
The First Amendment protects freedom of speech, religion, the press, assembly and ___.|The First Amendment protects speech, religion, the press, assembly and petition, which means asking the government to change something.
Under the Constitution, every state also has ___.|Under the Constitution, every state also has its own state government, with its own governor, lawmakers and courts.
Power shared between the national government and the state governments is called ___.|Federalism means power is shared between the national government and the state governments.
The Constitution can be changed by ___.|The Constitution can be changed by adding an amendment. It takes approval from Congress and three fourths of the states.
Which is a responsibility of a citizen?|Obeying the laws is a responsibility of every citizen. Laws help keep people safe and treat everyone fairly.
Which is a right of people in the United States?|Freedom of speech is a right protected by the First Amendment. People may share their ideas and opinions.
Citizens aged 18 and over have the right to ___.|Citizens aged 18 and over have the right to vote, so they help choose their leaders.
Serving on a jury is a ___ of citizens.|Serving on a jury is a duty of citizens. A jury of ordinary people helps make trials fair.
Paying taxes is a ___ of citizens.|Paying taxes is a responsibility of citizens. Taxes pay for things everyone shares, like roads and schools.
Taxes pay for things like roads, schools and ___.|Taxes pay for public services everyone shares, like roads, schools and fire departments.
Which is a way to be a good citizen?|Helping clean up a park is a way to be a good citizen, because it makes a shared place better for everyone.
A fair trial is a right of people ___ of a crime.|A fair trial is a right of people accused of a crime. Everyone is treated as innocent until proven guilty.
Freedom of religion means people may ___.|Freedom of religion means people may choose their own beliefs, and the government cannot force or forbid any religion.
Which is NOT a right of United States citizens?|Voting at age 10 is not a right. In the United States, citizens must be 18 or older to vote.
Freedom of the press means newspapers can ___.|Freedom of the press means newspapers can report the news without government control, so people can learn what is happening.
A citizen is a person who belongs to a ___.|A citizen is a person who belongs to a country, with rights and responsibilities there.
Rights come with ___.|Rights come with responsibilities. For example, the right to vote comes with the duty to learn about the choices.
A student who returns a library book on time is showing ___.|Returning a library book on time shows responsibility, because you keep a promise and let others have a turn.
Something you can touch and buy, like a shirt, is a ___.|A shirt is a good, something you can touch and buy.
Work done for you, like a haircut, is a ___.|A haircut is a service, work someone does for you, not an object you take home.
Which one is a service?|A dentist cleaning teeth is a service, because it is work done for you, not a thing you can hold.
Which one is a good?|A bicycle is a good, an object you can touch, buy and take home.
A person who buys goods and services is a ___.|A person who buys goods and services is a consumer. "Consume" means to use up.
A person or company that makes goods is a ___.|A producer is a person or company that makes goods, like a farmer growing corn or a factory building cars.
Money earned from a job is called ___.|Money earned from a job is income. It is money that comes in to you.
Trading things without using money is called ___.|Bartering is trading things without money, like swapping eggs for a loaf of bread.
Money that people pay to the government for public services is called ___.|Taxes are money people pay to the government, which uses it for public services like roads and parks.
A place where people keep their money safe is a ___.|A bank keeps people's money safe, and it can pay a little extra, called interest, on savings.
Spending less than you earn lets you ___.|Spending less than you earn leaves money left over, so you can save it.
Something that is hard to get and that many people want is said to be ___.|Something hard to get that many people want is scarce. There is not enough for everyone who wants it.
A budget is a plan for how to ___ money.|A budget is a plan for how to spend and save money, so you know where each dollar goes.
A factory line where each worker does one job is an example of ___.|When each worker does one job, that is division of labor. Workers get quick at their task, so more gets made.
Supply is how much of something is ___.|Supply is how much of something is for sale or available. Full shelves mean a big supply.
Demand is how much people ___ something.|Demand is how much people want to buy something. Long lines of shoppers mean high demand.
Many people want a toy but there are few of them. The price usually ___.|When many people want a few toys, buyers compete for them, so the price usually goes up.
A store has too many apples and few buyers. The price usually ___.|With too many apples and few buyers, the store lowers prices to sell them, so the price usually goes down.
When demand goes up and supply stays the same, prices tend to ___.|When demand goes up and supply stays the same, more buyers compete for the same goods, so prices tend to rise.
When supply goes up and demand stays the same, prices tend to ___.|When supply goes up and demand stays the same, sellers have extra to sell, so prices tend to fall.
A frost destroys many orange trees. The supply of oranges ___.|A frost destroys orange trees, so fewer oranges grow. The supply of oranges goes down.
More people want umbrellas on a rainy day. The demand ___.|On a rainy day, more people want umbrellas, so the demand goes up.
A price is the amount of money you pay for ___.|A price is the amount of money you pay for a good or service.
Competition between businesses often leads to ___.|Businesses compete to win shoppers, which often leads to lower prices and better goods.
A market is any place where buyers and ___ meet.|A market is any place where buyers and sellers meet, from a farm stand to a website.
Very few of a rare stamp exist and many people want one. Its price is ___.|Very few rare stamps exist and many people want one, so its price is high.
A shop has too many winter coats left in spring. It may ___ the price to sell them.|A shop with too many coats in spring may lower the price, so shoppers buy them before warm weather.
Which would make the price of gas go up?|Less gas being supplied while drivers still need it would make the price go up.`,
  // WHY-3: Discovery Garden (d_garden, grades 1-2), Canyon Trail (d_canyon, grade 4), Volcano Ridge (d_ridge, grade 6)
  'sci_plant 1': `
Most plants start out as a tiny ___.|Most plants start as a tiny seed. A baby plant waits inside it.
A seed is planted and watered. What grows out of it first?|A tiny root comes out first. It reaches down to drink water and hold on.
A young plant that has just come up out of the soil is called a ___.|A seedling is a young plant that just came up out of the soil.
What does a bean plant grow from?|A bean plant grows from a bean seed planted in the soil.
Many plants grow flowers. What can a flower make?|A flower makes seeds. Those seeds can grow into new plants.
A seedling gets water and sunlight for many days. What happens?|With water and sunlight, a seedling grows taller day by day.
What do plants need to live and grow?|Plants need water and sunlight. Roots drink the water, and leaves catch the light.
A plant is kept in a dark closet for many days. What will happen to it?|Without light, a plant cannot make its food. It turns pale and weak.
A plant gets no water for a long time. What happens?|Without water, a plant wilts and droops. Its leaves and stem go soft.
Water goes into a plant through its ___.|Roots soak up water from the soil and send it up into the plant.
Plants need light. Where would a plant grow best?|A plant grows best by a sunny window, where lots of light comes in.
Two plants get the same water. One sits in the sun and one sits in a dark cupboard. Which grows better?|The one in the sun grows better. Plants need light to make their food.
Plants growing too close together have a hard time. What do they need more of?|Plants need space. Packed too close, they must share the water, light and soil.
Plants make their own food. What do they use to make it?|Leaves use sunlight, air and water to make food for the plant.
When you eat a carrot, which part of the plant are you eating?|A carrot is the root. It grows down under the ground.
When you eat lettuce, which part of the plant are you eating?|Lettuce is the leaves of the plant. We eat its big green leaves.
When you eat a peanut, you are eating a plant's ___.|A peanut is a seed. Plant one, and a peanut plant can grow.
An apple is the ___ of an apple tree.|An apple is the fruit of an apple tree. It holds the seeds inside.
A pea pod holds the plant's ___.|A pea pod holds the plant's seeds. Each little pea is a seed.
A dandelion seed has a fluffy top. What carries it far away?|The wind carries a dandelion seed far away. Its fluffy top helps it float.
A burr is a seed with tiny hooks. How does it travel?|A burr's tiny hooks stick to animal fur. The animal carries it to a new place.
A coconut can float. How can a coconut seed get to a new island?|A coconut floats on water. The sea can carry it to a new island.
A squirrel buries acorns and forgets some. What can a forgotten acorn do?|An acorn is an oak seed. A forgotten acorn can grow into an oak tree.
Bees visit flowers. What do they carry from flower to flower that helps make seeds?|Bees carry pollen from flower to flower. Pollen helps flowers make seeds.`,
  'sci_wx 1': `
Which tool tells you how hot or cold it is outside?|A thermometer tells how hot or cold it is outside.
The red line in a thermometer goes up. What does that mean?|When it is getting warmer, the red line in a thermometer goes up.
A rain gauge is a tool that measures ___.|A rain gauge catches rain, so it measures how much rain fell.
A windsock is flapping straight out. What does that tell you?|A windsock flaps straight out when it is windy. Strong wind fills it up.
A forecast tells us ___.|A forecast tells us what the weather will probably be, like rain or sun tomorrow.
The forecast says it will rain all day. What should you take outside?|An umbrella keeps you dry when the forecast says rain all day.
The forecast says it will be very cold and snowy. What should you wear?|A warm coat and mittens keep you warm on a cold, snowy day.
You hear thunder outside. What should you do?|Thunder means lightning is near. Go inside a building to stay safe.
Why is it not safe to stand under a tall tree in a thunderstorm?|Lightning can hit tall things, like trees. A building is a safer place to be.
A tornado warning comes on the radio. Where is the safest place to go?|Go to the lowest floor, away from windows. Strong wind can break glass.
A tornado is a ___.|A tornado is a spinning funnel of wind that reaches down from a storm cloud.
A hurricane is a giant storm that forms over ___.|A hurricane forms over warm ocean water. The warm water gives the storm its power.
What happens to a puddle on a hot, sunny day?|The hot sun warms the water, so the puddle dries up into the air.
You stand in bright sun, then you step under a big leafy tree. Where do you feel cooler?|You feel cooler in the shade. The leafy tree blocks the sun's light.
Sunlight shines on a rock all afternoon. How does the rock feel?|Sunlight warms what it shines on, so the rock feels warm.
Which season usually has the most hours of daylight?|Summer has the most hours of daylight. The sun sets late on summer evenings.
In winter, the sun usually sets ___ than in summer.|In winter, the sun sets earlier than in summer, so the days are shorter.
What happens in the sky every single day?|Every day, the sun rises in the morning and sets in the evening.
The Moon seems to change shape. About how long does it take to show all its shapes?|The Moon shows all its shapes in about a month. Then it starts again.
Where does the sun come up in the morning?|The sun comes up in the east every morning and goes down in the west.
A thunderstorm is coming. What do the clouds look like?|Storm clouds are tall and dark. They are full of rain.
Hail is ___.|Hail is balls of ice that fall from storm clouds, even on a warm day.
A person whose job is to study the weather is a ___.|A meteorologist studies the weather and tells us the forecast.`,
  'sci_rock 1': `
Sand is made of tiny pieces of ___.|Sand is made of tiny pieces of rock, broken down by water and wind.
Which one is the hardest?|A pebble is a small rock, so it is the hardest one.
A very big rock is called a ___.|A very big rock is called a boulder. It is too big to lift.
A small, smooth, round rock from a river is a ___.|A pebble is a small, smooth, round rock, like the ones in a river.
Why are rocks in a river often smooth and round?|Moving water rubs river rocks for a long time. Their sharp edges wear away.
What is soil good for?|Soil is good for growing plants. Roots hold on and get water there.
Which animal makes soil better by digging tunnels in it?|An earthworm digs tunnels in soil. The tunnels let air and water reach the roots.
Which kind of soil is sticky and can be shaped like dough when it is wet?|Clay is sticky when it is wet, so you can shape it like dough.
You pour water on dry sand. What happens?|Sand has lots of tiny spaces, so water soaks in quickly.
Fossils are often found inside ___.|Fossils are often found inside rock. They are shapes and bones from long ago.
Which of these is NOT made of rock?|A wooden bench is made of wood from trees, not rock.
Which material would make the best window?|Glass makes the best window because you can see right through it.
Which material is best for a warm winter hat?|Wool is soft and thick, so a wool hat keeps your head warm.
Which would keep you dry in the rain?|Rain cannot soak through plastic, so a plastic raincoat keeps you dry.
Which would make the strongest walls for a house?|Bricks are hard and strong, so they make the strongest walls.
Which material bends and stretches easily?|Rubber bends and stretches easily, then goes back to its shape.
Most of the water on Earth is in the ___.|Most of Earth's water is in the oceans. Oceans cover most of the globe.
An earthquake shakes the ground for a few seconds. That is a ___ change to the land.|An earthquake is a quick change. It shakes the land in just seconds.
A river slowly carves a deep canyon. How long does that take?|Carving a deep canyon takes a very long time. Water wears rock away bit by bit.
Wind blows sand against a rock for many years. What happens to the rock?|Blowing sand rubs the rock, so it slowly wears away.
How can a farmer stop wind from blowing away soil?|Plant rows of trees. They block the wind, so it cannot blow the soil away.
Rain is washing a hill of dirt away. What can help hold the dirt in place?|Planting grass helps. Grass roots hold the dirt in place when it rains.`,
  'sci_mach 1': `
Which simple machine is a slanted surface that helps move things up?|A ramp is a slanted surface. It helps you move heavy things up.
It is easier to push a heavy box up a ___ than to lift it straight up.|Pushing a box up a ramp takes a smaller push than lifting it straight up.
A wheel turns on a rod. What is the rod called?|The rod a wheel turns on is called an axle.
A seesaw is a kind of ___.|A seesaw is a lever. It tips up and down on a middle point.
A rope on a flagpole goes over a small wheel at the top. That wheel is a ___.|That little wheel is a pulley. Pull the rope down, and the flag goes up.
An ax splits wood. Its sharp blade is a ___.|An ax blade is a wedge. Its thin, sharp edge pushes the wood apart.
Which simple machine is like a ramp wrapped around a pole?|A screw is like a ramp wrapped around a pole. Its ridges wind round and round.
Wagons and bikes are easy to move because they have ___.|Wheels roll, so wagons and bikes are easy to move.
A doorknob is a kind of ___.|A doorknob is a wheel and axle. Turning the knob turns the rod inside.
A slide at the playground is shaped like a ___.|A slide is shaped like a ramp. It slants from high to low.
A shovel helps you lift dirt. It works like a ___.|A shovel works like a lever. You push down on the handle to lift the dirt.
A doorstop is pushed under a door to hold it open. A doorstop is a ___.|A doorstop is a wedge. Its thin end slides under the door and holds it.
A jar lid twists on and off. The ridges on the lid work like a ___.|A jar lid's ridges work like a screw. They twist to hold the lid tight.
Simple machines help us by making work ___.|Simple machines make work easier, like a ramp for a heavy box.
You push a toy car softly, then hard. When does it go farther?|It goes farther after the hard push. A hard push makes the car go faster.
A ball rolls toward you and you push it back. What happens?|A push can change which way a ball moves, so it goes back the other way.
Pulling a sled on snow is easier than on grass. Why?|Snow is smooth and slippery, so a sled slides easily. Grass rubs and slows it.
A shopping cart full of food is harder to push than an empty one. Why?|A full cart is heavier. Heavier things need a bigger push to move.
Which takes the smallest push to move?|A toy car with wheels rolls easily, so it takes the smallest push.
A magnet pulls on which one?|A magnet pulls on some metals, like a steel paper clip.
What makes a swing go higher?|A bigger push makes a swing go higher.
Two ramps go up to the same step: a long, gentle ramp and a short, steep ramp. Which one is easier to push a wagon up?|The longer, gentle ramp is easier. It needs a smaller push than the steep one.`,
  'civ_past 1': `
Long ago, before electric lights, people lit their homes with ___.|Before electric lights, people lit their homes with candles.
Long ago, before cars, many people traveled on land by ___.|Before cars, many people traveled on land by horse and wagon.
Long ago, people sent messages far away by writing ___.|Long ago, people wrote letters. The mail carried them far away.
Long ago, people kept food cold in an icebox. Today we use a ___.|Today a refrigerator keeps food cold. Long ago, an icebox used a big block of ice.
Long ago, many children went to a school with ___.|Many schools long ago had just one room. Children of all grades learned together.
Long ago, people washed clothes by hand on a ___.|Long ago, people scrubbed clothes by hand on a bumpy washboard.
Which of these is from long ago?|A horse-drawn wagon is from long ago, before cars and buses.
Which one did people NOT have long ago?|People long ago did not have cell phones. Phones like that are new.
Long ago, people cooked over a fire. Today many people cook on a ___.|Today many people cook on a stove instead of over a fire.
Long ago, people used a spinning wheel to make ___.|A spinning wheel twists wool into yarn. People made clothes from the yarn.
Long ago, there were no big supermarkets. Many families got food by ___.|Many families long ago got food by growing it on their own farm.
What did children play long ago that children still play today?|Children played tag long ago, and they still play it today.
Which is true about life long ago and today?|Some things changed, like lights and cars. Some stayed the same, like families and play.
Which word means the time that already happened?|The past is the time that already happened, like yesterday.
Which word means the time that has not happened yet?|The future is the time that has not happened yet, like tomorrow.
The time that is happening right now is called the ___.|The present is right now, the time that is happening today.
A timeline puts events in order by ___.|A timeline puts events in order by when they happened, from first to last.
A calendar helps us keep track of ___.|A calendar helps us keep track of days, weeks and months.
How many days are in one week?|One week has seven days, from Sunday to Saturday.
Many photos from long ago are in ___.|Many old photos are black and white. Most cameras back then could not show colors.
Which of these can show the history of your family?|Old photos and letters show how your family lived long ago.
A museum is a place where we can see ___.|A museum keeps things from long ago, so we can see them and learn.`,
  'civ_work 1': `
Things people make or grow to sell, like bread and shoes, are called ___.|Bread and shoes are goods. Goods are things people make or grow to sell.
Jobs people do to help others, like fixing teeth or cutting hair, are called ___.|Fixing teeth and cutting hair are services. A worker does a job for you.
Which of these is a good you can buy?|A loaf of bread is a good. You can hold it and take it home.
Which of these is a service someone does for you?|A haircut is a service. A worker does the job for you.
A mail carrier brings letters to your home. That job is a ___.|Bringing the mail is a service. The mail carrier does a job for you.
A farmer who grows apples to sell is a ___.|A farmer who grows apples to sell is a producer. Producers make or grow goods.
A person who buys and uses goods is called a ___.|A consumer buys and uses goods, like a family buying apples.
What does a factory do?|A factory makes goods, like toys, cars and shoes.
A farmer grows wheat. A baker uses the wheat to make ___.|Wheat is ground into flour, and a baker uses the flour to make bread.
Who fixes leaky pipes and sinks?|A plumber fixes leaky pipes and sinks with tools like a wrench.
Who flies an airplane?|A pilot flies an airplane and keeps it safe in the sky.
Who cooks meals in a restaurant?|A chef cooks meals in a restaurant kitchen.
Who fixes cars when they break?|A mechanic fixes cars when they break.
Who builds things out of wood, like tables and shelves?|A carpenter builds things out of wood, like tables and shelves, with a saw and hammer.
Most grown-ups work at jobs to ___.|Most grown-ups work to earn money. They use it to buy what they need.
You want a bike, but it costs more than you have. What can you do?|Save your money a little at a time, and soon you can buy the bike.
A place that keeps money safe is a ___.|A bank keeps money safe until people need it.
Giving something to get something else back is called ___.|Giving something to get something back is trading, like swapping a sticker for a ball.
The amount of money something costs is its ___.|The price is how much money something costs.
Coins and paper bills are kinds of ___.|Coins and paper bills are money. People use them to buy things.
Where do people go to buy food?|People buy food at a grocery store, like milk, bread and apples.`,
  'sci_enr 1': `
Two balls are the same size. One rolls fast and one rolls slowly. Which has more energy?|The fast ball has more energy. The faster something moves, the more energy of motion it has.
A bike speeds up as it goes down a hill. What happens to its energy of motion?|As the bike goes faster down the hill, its energy of motion gets bigger. More speed means more energy.
A bowling ball hits the pins and they fly apart. What did the ball pass to the pins?|The rolling ball passed its energy to the pins. That energy is what sends them flying apart.
A crash at high speed does more damage than a crash at low speed. Why?|The fast car has more energy, so it hits much harder. More speed means more energy, and more damage.
Two toy cars bump into each other. Which of these is made when they bump?|When things bump, some of their energy turns into sound. That is why you hear a click or a clunk.
A soccer ball is kicked harder than before. What happens?|A harder kick gives the ball more energy, so it moves faster.
When you rub your hands together quickly, they get ___.|Rubbing makes friction, and friction turns your motion into heat. That is why your hands get warm.
A doorbell button is pushed. The electricity is changed into ___.|Pushing the button sends electricity to the bell, and the bell changes it into sound you can hear.
Electric energy travels from a power plant to your home through ___.|Electricity travels through wires. Power lines carry it from the power plant all the way to the outlets in your home.
A calculator has a small solar panel. The panel turns ___ into electricity.|A solar panel turns light into electricity. That is why a calculator works best in a bright room.
A toy car with a battery rolls across the floor. The battery's stored energy became ___.|The battery's stored energy became motion. It ran a little motor that turned the wheels.
How does the sound of a bell travel to your ears?|The bell shakes the air, and those vibrations in the air travel to your ears as sound.
You hold a cup of hot cocoa. Which way does the heat move?|Heat always moves from warmer things to cooler things, so it moves from the hot cup to your hands.
Which one changes electricity into sound?|A speaker changes electricity into sound. Its parts shake back and forth to make sound waves in the air.
Coal, oil and natural gas formed from the remains of plants and animals that lived ___.|Coal, oil and natural gas formed from plants and animals that lived long ago, buried and squeezed deep underground.
Why are coal and oil called nonrenewable?|Coal and oil take a very long time to form, so once we burn them up, nature cannot make more soon.
Which energy source will not run out?|Sunlight will not run out. The Sun shines every day, so it is a renewable energy source.
A dam on a river uses moving ___ to make electricity.|A dam uses moving water. The rushing water spins machines called turbines, and they make electricity.
Burning fuels like coal and oil can make the air ___.|Burning coal and oil sends smoke and gases into the air, and that makes the air dirty.
Which is a way to save energy at home?|Turning off lights you are not using saves energy. A light that is off uses no electricity at all.`,
  'sci_lite 1': `
A toy boat floats on a pond. A wave passes by. What does the boat do?|The boat bobs up and down. A wave moves through the water, but the water and the boat mostly stay in place.
How tall a wave is, from its resting level to its top, is called its ___.|A wave's amplitude is how tall it is, measured from its resting level up to its top.
Two waves are the same height. The one with tops farther apart has a longer ___.|The wave with tops farther apart has a longer wavelength. Wavelength is the distance from one top to the next.
Big ocean waves carry ___ energy than small ripples.|Big ocean waves carry more energy than small ripples. Taller waves push harder on anything they hit.
A loud drum beat and a soft drum beat: which sound wave has a bigger amplitude?|The loud beat has a bigger amplitude. A harder hit makes taller sound waves, and taller sound waves sound louder.
Over many years, ocean waves can slowly wear away a ___.|Waves crash against a rocky cliff again and again. Over many years they slowly wear the rock away.
Sound is made when something ___.|Sound is made when something vibrates. The quick back and forth shaking sends sound waves through the air.
You can see a book because light bounces off it and enters your ___.|Light bounces off the book and enters your eyes. That is how you see it.
In a completely dark room, can you see a red ball?|No, because no light reaches your eyes. You only see the ball when light bounces off it and travels to you.
Which surface reflects light best?|A smooth mirror reflects light best. Its smooth, shiny surface bounces light straight back without scattering it.
Light travels in ___ lines.|Light travels in straight lines. That is why it cannot bend around corners to reach you.
A shadow forms when an object ___ light.|A shadow forms when an object blocks light. The dark spot is where the light cannot reach.
Light passes easily through ___.|Light passes easily through clear glass. That is why windows are made of it.
You see lightning before you hear its thunder. Why?|Light travels much faster than sound, so you see the lightning flash first and hear the thunder later.
Long ago people sent messages over wires as long and short clicks. This was ___.|Morse code sent messages as long and short clicks. Each letter had its own pattern of dots and dashes.
A computer stores pictures and words as patterns of ___.|A computer stores pictures and words as patterns of numbers, using just two digits, zero and one.
A light that blinks on and off in a pattern can send a ___.|A blinking light can send a message. Each pattern of long and short flashes stands for a letter or word.
A drum pattern can carry a message far away because sound ___.|Sound travels through the air, so drum beats can carry a message to people far away.
When you send a text, your words travel as a ___.|Your text travels as a coded signal. The phone turns your words into a pattern, and another phone turns it back.`,
  'sci_shape 1': `
A river cuts deeper and deeper into rock. Over a very long time it can make a ___.|A river carries sand and stones that scrape its bed. Over a very long time, the river can cut a deep canyon.
Water seeps into a crack in a rock and freezes. What happens to the crack?|The crack gets wider. Water grows bigger when it freezes, so the ice pushes the rock apart.
A tree's roots grow into a crack in a rock. Over time the roots can ___.|The roots can split the rock. As they grow thicker, they push hard on the sides of the crack.
Rocks that tumble along a fast stream for a long time become ___.|They become smooth and round. Bumping and rubbing against other rocks wears off their sharp edges.
Strong winds blow sand against a rock for many years. What happens to the rock?|The rock wears down. Blowing sand scrapes it a little at a time, like sandpaper.
A heavy rain washes soil off a bare hillside. This is ___.|That is erosion: rain carrying soil away. Bare ground has no plant roots to hold the soil in place.
Where a river slows down and enters the sea, it drops sand and mud. This can build a ___.|That builds a delta. The slow water drops its sand and mud, and they pile up into new land.
In rock layers that have not been moved, which one is usually the oldest?|The bottom layer is usually the oldest, because it settled first and the newer layers piled on top.
A rock layer holds fossils of ferns that need a lot of rain. What was the place like when that layer formed?|The place was wet and green. Ferns that need a lot of rain could only have grown there if it was rainy.
Rock layers are like pages in a history book because they show ___.|Rock layers show what happened in the past, layer by layer, like pages you can read from the bottom up.
A layer with fish fossils lies under a layer with fossils of land plants. What changed?|Water turned into dry land. The lower fish layer is older, so the sea came first and the land plants later.
Scientists who study rocks and the history of Earth are called ___.|Geologists study rocks and the history of Earth. They read rock layers and fossils to learn what happened long ago.
On a map of the world, earthquakes and volcanoes are not spread out evenly. How are most of them found?|Most are found in long belts, along the edges of the giant slabs of rock that make up Earth's surface.
A flood warning is given for your town. What is the safest thing to do?|Moving to higher ground is safest, because floodwater collects in low places. Never walk or drive through it.
Engineers build some buildings to sway a little in an earthquake so they ___.|Buildings that sway a little bend instead of breaking, so they do not fall down when the ground shakes.
A levee is a high bank of earth built along a river to ___.|A levee keeps floods out of towns. The high bank of earth holds the river back when the water rises.
Scientists watch a volcano for small earthquakes and gas. These can be signs that it may ___.|Small earthquakes and gas mean melted rock is moving under the volcano, so it may erupt soon.
A landslide is most likely on a ___.|A steep hill after heavy rain. Soaked soil gets heavy and slippery, and on a steep slope it can slide down.
Planting trees on a bare hillside helps stop ___.|Tree roots hold the soil in place, so planting trees stops soil from washing away in the rain.`,
  'sci_part 1': `
A rose has sharp thorns on its stem. How do the thorns help the rose?|The thorns keep animals from eating the rose. A sharp poke teaches a hungry animal to leave it alone.
A turtle's hard shell helps it ___.|A turtle's hard shell keeps it safe from predators. It can pull in its head and legs to hide.
A flower's bright colors and sweet smell help bring ___ to it.|Bright colors and sweet smells bring bees and butterflies. They sip nectar and carry pollen from flower to flower.
An eagle's sharp, curved claws help it ___.|An eagle's sharp, curved claws, called talons, grab and hold its food so it cannot get away.
A fish uses its fins to ___.|A fish uses its fins to steer and swim. Fins help it turn, stop and stay balanced in the water.
A porcupine's sharp quills help it ___.|A porcupine's sharp quills protect it. An animal that gets poked by them learns to stay away.
A duck's feathers are coated with oil. This keeps the duck ___.|The oil keeps the duck dry in the water, because water rolls right off oily feathers.
Which part inside your body is a muscle that keeps working even while you sleep?|The heart is a muscle that keeps working, even while you sleep, pumping blood all around your body.
Fish take in oxygen from the water with their ___.|Fish take in oxygen with their gills. Water flows over the gills, and they pull oxygen out of it.
Your skeleton gives your body its shape and ___.|Your skeleton gives your body shape and support. Without bones, your body would flop like a rag doll.
Tiny tubes inside a plant's stem carry ___ up from the roots to the leaves.|Tiny tubes in the stem carry water up from the roots to the leaves, a bit like drinking straws.
Muscles move your bones by ___.|Muscles move bones by pulling on them. A muscle gets shorter and tugs the bone along with it.
Your stomach helps your body ___.|Your stomach helps break down food. It squeezes and mixes the food with juices so your body can use it.
Your skull protects your ___.|Your skull protects your brain. It is a hard, bony case around the brain, like a helmet.
You touch a hot pan and pull your hand away fast. What carried the message?|Your nerves carried the message. They send signals between your hand and your brain and spinal cord in a flash.
Where does your body make sense of what your eyes see?|Your brain makes sense of what your eyes see. Your eyes take in light and send messages to the brain.
A rabbit hears a twig snap and runs away. Which sense warned it?|Hearing warned the rabbit. Its big ears picked up the sound of the twig, so it ran.
An owl hunts at night. What helps it find mice in the dark?|Sharp hearing helps an owl hunt in the dark. It can hear a mouse moving even when it cannot see it.
You smell smoke and leave the room. Your brain used a message from your ___.|Your nose sensed the smoke and sent a message to your brain, so you knew to leave the room.
A snake flicks its tongue in and out to ___.|A snake flicks its tongue to smell the air. The tongue picks up smells and brings them into its mouth.`,
  'civ_gov4 1': `
Who signs bills to make them state laws?|The governor signs bills to make them state laws. The governor leads the state, the way a mayor leads a city.
The group of elected people who make the laws for a state is the state ___.|The state legislature is the group of elected people who make the laws for the state.
A state's capital city is where ___.|A state's capital is where lawmakers and the governor work. It is not always the biggest city in the state.
Who decides if someone broke a state law?|Courts and judges decide if someone broke a state law. They listen to both sides and follow the law.
Every state has its own constitution. It is a plan for ___.|A state's constitution is a plan for how its government works. It lists the jobs and the rules for leaders.
State governments use tax money to pay for things like ___.|States use tax money to pay for things everyone shares, like highways and parks.
Each state sends people to Congress in Washington, D.C. Congress makes laws for ___.|Congress makes laws for the whole country. People from every state work together in Washington, D.C.
In many cities, the group that makes local laws is the ___.|In many cities, the city council makes the local laws. Its members are chosen by people who live there.
Which service is usually run by a city or town?|Trash and recycling pickup is usually run by a city or town, because it is a service close to home.
Most states are divided into smaller areas called ___.|Most states are divided into smaller areas called counties. Each county has its own local government.
A school board makes decisions about ___.|A school board makes decisions about the public schools in its area, like what to teach and how to spend money.
A town's public library is paid for mostly by ___.|A public library is paid for mostly by local taxes, money that people in the town pay to share services.
People in a town want a new park. Who should they ask?|They should ask their city council. The council makes decisions about local things, like parks.
Which job belongs to the national government, not a state or a town?|Printing money is a job for the national government, so the same dollars work everywhere in the country.
Which is usually done by a state government?|A state government gives out driver's licenses. Each state sets its own driving rules and tests.
A mayor leads a city. A governor leads a state. Who leads the whole country?|The President leads the whole country, the way a governor leads a state and a mayor leads a city.
Citizens choose their governor by ___.|Citizens choose their governor by voting in an election. The person with the most votes wins.
A town, a state and the nation each have a government. This means people follow ___.|People follow laws from all three: town, state and nation. Each government makes laws for its own area.
Why do towns have their own governments?|Towns have their own governments to take care of local needs, like streets, parks and fire stations.`,
  'civ_reg 1': `
The Midwest has flat land and rich soil. It is known for growing ___.|The Midwest grows corn and wheat. Its flat land and rich soil are just right for big farms.
The Southwest has many deserts. Its weather is mostly ___.|The Southwest has mostly hot and dry weather. Deserts get very little rain.
The Rocky Mountains run through the ___ region.|The Rocky Mountains run through the West, a region of tall mountains, wide valleys and big open spaces.
Many of the oldest cities in the United States, like Boston, are in the ___.|Many of the oldest cities, like Boston, are in the Northeast, where many early English settlers built towns by the sea.
Florida, in the Southeast, is famous for growing ___.|Florida's warm, sunny weather is just right for growing oranges, so the Southeast is famous for them.
The Pacific Ocean is along the coast of the ___ region.|The Pacific Ocean is along the coast of the West region, on the far left side of the map.
Which region has much of the Great Plains, with its many farms and ranches?|Much of the Great Plains is in the Midwest. Its wide, flat grassland is just right for farms and ranches.
Why do many people in the Northeast work in fishing and shipping?|The Northeast is next to the Atlantic Ocean, so many people there work in fishing and shipping.
Which region is most often hit by hurricanes in late summer and fall?|The Southeast is most often hit by hurricanes. They grow over warm ocean water in late summer and fall.
Water, trees and soil are ___ resources.|Water, trees and soil are natural resources, because they come from nature, not from people.
A doctor's skills and knowledge are a ___ resource.|A doctor's skills and knowledge are a human resource: what a person knows how to do.
A tractor a farmer uses to grow crops is a ___ resource.|A tractor is a capital resource, a tool people made to help make other things, like crops.
A sawmill turns logs into boards. The logs come from which natural resource?|The logs come from trees, a natural resource. The sawmill cuts the trees into boards for building.
Which one is a human resource?|A teacher's skill at teaching is a human resource, because it is something a person knows how to do.
Why can't every place make everything it needs?|Places have different resources, like soil, water or trees, so no place can make everything it needs.
Florida grows oranges and Idaho grows potatoes. How can people in each state get both?|By trading, each state sells what it grows well and buys what it cannot grow, so people get both.
Goods a country buys from other countries are called ___.|Imports are goods a country buys from other countries. Think of "im-" as bringing goods in.
Goods a country sells to other countries are called ___.|Exports are goods a country sells to other countries. Think of "ex-" as sending goods out.
When a region makes a lot of one thing it does well, it is ___.|That is specializing: making a lot of one thing a region does well, then trading for other things.
Trucks, trains and ships help trade because they ___.|Trucks, trains and ships carry goods between cities and states, so things made in one place reach another.`,
  'sci_web 1': `
In an energy pyramid, which level has the most energy?|The producers at the bottom hold the most energy. Plants capture it from sunlight, and each level above gets only part.
About how much of the energy at one level of an energy pyramid passes up to the next level?|Only about 10 percent of the energy passes up a level. The rest is used for living or lost as heat.
Most of the energy at each level is not passed up. Where does it go?|Animals use most of their energy to move, grow and stay warm, so it is used for living and lost as heat.
Why are there fewer hawks than mice in a field?|Less energy reaches the top level, so a field can feed many mice but only a few hawks that hunt them.
A bear eats berries, fish and insects. This makes it ___.|An omnivore eats both plants and animals. Berries are plants, and fish and insects are animals, so the bear is an omnivore.
Fungi and bacteria break down dead things and return nutrients to the soil. They are ___.|Decomposers break down dead plants and animals. Fungi and bacteria return the nutrients to the soil so new plants can use them.
In a food web, an arrow points from the grass to the grasshopper. What does the arrow show?|Food web arrows show which way the energy flows. Here it flows from the grass into the grasshopper that eats it.
A tick feeds on a dog's blood and harms the dog. This relationship is ___.|In parasitism, one living thing gains and the other is harmed. The tick feeds on the dog, and the dog is hurt.
A bird builds a nest in a tree. The bird is helped and the tree is not affected. This is ___.|In commensalism, one side is helped and the other is not affected. The bird gets a home, and the tree is unchanged.
Bees get nectar from flowers and carry pollen between them. Both are helped. This is ___.|In mutualism, both sides gain. Bees get food from the nectar, and flowers get their pollen carried so they can make seeds.
An owl hunts and eats a mouse. In this relationship the owl is the ___.|A predator hunts and eats other animals. The owl is the predator, and the mouse it catches is its prey.
In parasitism, the living thing that is harmed is called the ___.|The host is the living thing a parasite feeds on or lives in. The parasite gains, and the host is harmed.
Sea otters eat sea urchins, and sea urchins eat kelp. What happens to the kelp if the otters disappear?|Without otters, sea urchins multiply and munch the kelp, so it gets eaten away. One predator protects the whole kelp forest.
Anything that keeps a population from growing larger, like a shortage of food or space, is a ___.|A limiting factor keeps a population from growing larger. When food or space runs short, not every animal can survive.
The largest population an area can support over time is its ___.|Carrying capacity is the largest population an area can support over time, set by how much food, water and space it has.
A dry summer leaves little grass on a prairie. What will likely happen to the number of prairie dogs?|Less grass means less food, so the number of prairie dogs will likely go down. Food is a limiting factor.
Deer have plenty of food and no wolves nearby. Their population will likely ___.|With plenty of food and no wolves hunting them, more deer survive and have young, so the population will grow.
Two kinds of birds want the same few nesting holes in old trees. What are they competing for?|Nesting holes are safe places to live and raise young, so the birds are competing for shelter.
Wolves were brought back to a park and began hunting elk there. Over time the number of elk ___.|Wolves hunted the elk, so more elk were eaten than before, and over time the number of elk went down.
Which is a non-living factor that can limit a population?|Water is not alive, but every living thing needs it, so the amount of water is a non-living limiting factor.`,
  'sci_deep 1': `
As you go deeper inside Earth, the temperature ___.|Earth keeps great heat deep inside, so the temperature goes up as you go deeper. Deep mines feel hot for this reason.
The stiff outer shell made of the crust and the very top of the mantle is the ___.|The lithosphere is the stiff, rocky shell made of the crust and the top of the mantle. Lithos means stone in Greek.
The soft, slowly flowing part of the mantle that the plates ride on is the ___.|The asthenosphere is hot, soft rock in the upper mantle. It flows very slowly, so the stiff plates can ride on top.
The inner core is hotter than the outer core, but it is solid. Why?|The pressure there is so great that the metal is squeezed solid, even though the inner core is hotter.
Earth's core is made mostly of the metals iron and ___.|Earth's core is mostly iron and nickel. These heavy metals sank to the center when Earth was young and very hot.
How do scientists learn about Earth's deep layers, where no one has ever been?|No one can dig that deep, so scientists study earthquake waves. The waves bend and change speed in each layer.
Which part of Earth do we live on?|We live on the crust, Earth's thin, rocky outer layer. Compared with the whole Earth, it is thinner than an apple's skin.
Heat from deep inside Earth makes mantle rock flow in slow loops called ___.|Hot mantle rock rises, cools and sinks again in slow loops called convection currents. They help move Earth's plates.
Along the mid-ocean ridge, plates pull apart and new ___ forms.|At the mid-ocean ridge, melted rock rises into the gap as the plates pull apart, and it cools into new seafloor.
A deep ocean trench forms where one plate ___.|A deep ocean trench forms where one plate sinks under another, bending the seafloor down into a long, deep valley.
The Hawaiian Islands formed as a plate moved slowly over a ___.|At a hot spot, melted rock rises from deep below. As the plate slid over it, a chain of islands formed.
The Himalaya Mountains are still growing taller because two plates are ___.|The plate carrying India keeps pushing together with the plate carrying Asia, so the land crumples up and the Himalaya keep growing.
Earth's plates move very slowly, about as fast as ___.|Plates move a few centimeters a year, about as fast as your fingernails grow. Over a very long time, that adds up.
In East Africa, the land is slowly splitting as two plates pull apart. This makes a long ___.|When two plates pull apart, the land between them sinks and makes a long rift valley, like the one in East Africa.
Hot, melted rock rising up from the mantle can break through the crust and form a ___.|When melted rock, called magma, breaks through the crust, it builds a volcano. Once it pours out, it is called lava.
An earthquake under the ocean can push up a giant wave called a ___.|When an undersea earthquake jerks the seafloor up, it lifts the water above and starts a giant wave called a tsunami.
If you feel an earthquake indoors, what should you do?|Drop, cover and hold on keeps you low and shields your head from falling things, away from glass that may break.
The point deep underground where an earthquake begins is the ___.|The focus is the spot deep underground where the rocks first slip. The epicenter is on the surface right above it.
Most earthquakes happen when rocks along a ___ suddenly slip.|A fault is a crack where blocks of rock meet. Stress builds up until the rocks suddenly slip, and the ground shakes.
Why do people use bendable steel frames for buildings in places with many earthquakes?|Steel frames can flex, so they bend instead of breaking when the ground shakes. Stiff, brittle walls are more likely to crack.
Scientists cannot yet predict the exact day of an earthquake, but they can ___.|Most earthquakes happen along faults and plate edges, so scientists can map where earthquakes are likely and people can build safer there.`,
  'sci_storm 1': `
A huge body of air with about the same temperature and moisture all through it is called ___.|An air mass is a huge body of air that takes on the temperature and moisture of the land or sea below.
An air mass that forms over the warm Gulf of Mexico, also called the Gulf of America, is ___.|Air that sits over warm sea water picks up heat and water vapor, so that air mass is warm and humid.
The boundary where two different air masses meet is called a ___.|A front is the boundary where two different air masses meet. The weather often changes quickly as a front passes.
A cold front moves in fast. What weather often comes with it?|A fast cold front shoves warm air up quickly, which builds thunderstorms. Then cooler air moves in behind it.
When a warm front passes, the weather usually becomes ___.|At a warm front, warm air slides in to replace cooler air, so after it passes, the weather usually becomes warmer.
In winter, an air mass from northern Canada brings ___ weather.|Air over northern Canada sits on cold, snowy land far from warm seas, so it brings cold, dry weather.
Wind blows from areas of ___.|Air spreads from where it is packed tight to where it is not, so wind blows from high pressure to low pressure.
A high-pressure system usually brings ___.|In a high-pressure system, air sinks and warms, which keeps clouds from forming. So it usually brings clear, fair weather.
In a low-pressure system, air rises and cools and forms ___.|Rising air cools, and the water vapor in it condenses into tiny droplets. That is how a low-pressure system forms clouds.
A falling barometer reading often means ___.|A falling barometer means air pressure is dropping as a low moves in, so stormy weather is often coming.
Hurricanes form over ___.|Hurricanes form over warm ocean water. Warm, moist air rises from the sea and gives the storm its energy.
Why does a hurricane get weaker when it moves over land?|Over land, a hurricane loses its supply of warm, moist air from the ocean, so it runs low on energy and weakens.
The calm center of a hurricane is called the ___.|The eye is the calm center of a hurricane. Air sinks there and skies can clear, while the strongest winds circle it.
A spinning column of air that reaches from a thunderstorm down to the ground is a ___.|A tornado is a spinning column of air reaching from a thunderstorm down to the ground. It is narrow but very strong.
You see lightning and count 10 seconds before the thunder. About how far away is the storm?|Sound travels about a mile in five seconds, so 10 seconds before the thunder means the storm is about 2 miles away.
Scientists who study and forecast the weather are called ___.|Meteorologists study the air and forecast the weather. Geologists study rocks, astronomers study space, and botanists study plants.
A blizzard is a storm with strong winds and ___.|A blizzard brings strong winds and lots of blowing snow, so it becomes very hard to see far.
Over most of the United States, weather usually moves from ___.|Winds high above most of the United States blow from west to east, and they carry the weather along that way too.
The jet stream is a band of very fast wind ___.|The jet stream is a band of very fast wind high up in the atmosphere. It helps steer storms across the country.
On a sunny afternoon at the beach, a cool wind often blows from the sea toward the land. Why?|The land heats up faster than the water, so warm air rises over the land and cooler sea air flows in.
Moist air rises up the side of a tall mountain and drops rain. The other side of the mountain is often ___.|The air drops its rain rising up one side, so the far side is often dry. This is called a rain shadow.
A warm ocean current called the Gulf Stream flows up the East Coast and across the Atlantic. It makes the places it passes ___.|The Gulf Stream carries warm water from the south and warms the air above, so places it passes are milder in winter.`,
  'sci_wres 1': `
All the land that drains into one river or lake is called a ___.|A watershed is all the land that drains into one river or lake. Rain falling anywhere on it ends up there.
Rain soaks into the ground and fills spaces in rock and sand. This water is called ___.|Rain that soaks in and fills spaces in rock and sand is groundwater. Water that flows over the surface is runoff.
A layer of rock or sand underground that holds lots of water is called ___.|An aquifer is underground rock or sand full of tiny spaces that hold water. Wells pump water up from aquifers.
Most of the fresh water on Earth is frozen in ___.|About two thirds of Earth's fresh water is frozen in glaciers and ice caps, mostly in Antarctica and Greenland.
About how much of Earth's water is fresh water?|Almost all of Earth's water is salty ocean. Only 3 percent or less is fresh, and most of that is frozen.
Pollution dumped into a stream far upstream can harm people who live ___.|Water carries pollution along as it flows, so waste dumped upstream can harm people who live downstream.
People pump water out of an aquifer faster than rain can refill it. The water table will ___.|If water is pumped out faster than rain can refill the aquifer, the water table will drop, and wells may run dry.
Oil and natural gas formed from tiny ocean plants and animals buried long ago. So they are often found where ___.|Oil and gas come from sea life buried long ago, so they are found where ancient seas once were, even under deserts.
Why do some countries have lots of oil while others have almost none?|Oil formed only where conditions were right: lots of buried sea life, plus heat and pressure for a very long time.
Rich farm soil is often found near rivers because floods leave behind ___.|When rivers flood, they spread fresh mud full of nutrients over the land. That rich soil helps crops grow well.
Metal ores, like iron and copper, are dug out of the ground in a ___.|Metal ores are rocks that hold metal, so they are dug out of the ground in a mine, not pumped from wells.
A resource that people use faster than nature can replace it will ___.|If people use a resource faster than nature can replace it, the supply shrinks until it will run low or run out.
Wind farms are often built on open plains and coasts because ___.|Open plains and coasts have few hills or trees to block the wind, so the wind is strong and steady there.
Fertilizer washing off farms into a lake can cause ___.|Fertilizer feeds algae too, so too much algae grows. When it dies and rots, it can use up the oxygen fish need.
Cutting down a whole forest on a hillside can lead to ___.|Tree roots hold soil in place. Without them, rain washes the soil down the hill, causing more soil erosion.
Which choice helps protect a river's water?|Storm drains often flow straight into rivers without cleaning, so keeping chemicals out of storm drains helps protect the water.
Farmers plant rows across a slope, not up and down it, to ___.|Rows across a slope act like little walls. They slow water and save soil, so rain cannot race downhill carrying it off.
A city's treatment plant takes in river water and ___.|A treatment plant lets dirt settle, filters the water and kills germs. It cleans river water so it is safe to drink.
Planting new trees where a forest was cut down is called ___.|Re- means again, so reforestation means planting new trees to grow a forest again where one was cut down.
A city builds bike lanes and better buses. This helps ___.|When more people bike or ride the bus, fewer cars burn gasoline, and that helps cut air pollution from cars.`,
  'civ_river 1': `
The name Mesopotamia means "the land between the ___."|Mesopotamia comes from Greek words meaning the land between the rivers. It lay between the Tigris and the Euphrates.
Mesopotamia grew up between which two rivers?|Mesopotamia grew up between the Tigris and the Euphrates, two rivers in what is now Iraq. Their water let farmers grow crops.
Ancient Egypt grew up along the ___ River.|Ancient Egypt grew up along the Nile River. Most of Egypt is desert, so people lived close to its water.
Every year the Nile flooded and left behind ___.|Each yearly flood spread rich, dark soil over the riverbanks. Farmers planted in it once the water went down.
Early Chinese civilization began along the Yellow River, also called the ___.|Huang He means Yellow River in Chinese. Its water carries yellow silt, which gives the river its color and its name.
Why did early farmers dig canals from rivers?|Canals carried river water to bring water to their fields, so crops could grow even far from the river.
The ancient cities of Harappa and Mohenjo-daro were along the ___ River.|Harappa and Mohenjo-daro were cities of the Indus River valley, in what is now Pakistan. The river watered their farms.
The Yellow River was sometimes called "China's Sorrow" because ___.|The Yellow River flooded often and sometimes changed course. Its floods could destroy farms and towns, so it was called China's Sorrow.
The people of Sumer, in Mesopotamia, wrote by pressing marks into wet clay. This writing is called ___.|Cuneiform means wedge-shaped. Sumerian writers pressed a cut reed into wet clay, making little wedge marks that hardened as it dried.
Ancient Egyptians wrote with picture signs called ___.|Hieroglyphs were picture signs. Some stood for whole words and others for sounds, so Egyptians could write down anything.
Egyptians wrote on sheets made from a reed plant called ___.|Papyrus is a reed that grew along the Nile. Egyptians pressed its stems into sheets, and our word paper comes from papyrus.
Hammurabi, a king of Babylon, is famous for writing down a set of ___.|Hammurabi had his laws carved in stone for people to see. Written laws meant everyone could know the same rules.
Which invention from ancient Mesopotamia helped carts and potters?|The wheel was invented in ancient Mesopotamia. Potters spun clay on wheels, and wheels on carts made heavy loads easier to move.
Why did early people begin to write?|Early people began to write to keep records of crops, trade and laws. Writing held more than anyone could remember.
The great pyramids of Egypt were built as ___.|The great pyramids were built as tombs for pharaohs. Their huge size showed how powerful these rulers were.
A ruler of ancient Egypt was called a ___.|A pharaoh was a ruler of ancient Egypt. Pharaohs led the government, collected taxes and ordered great building projects.
When farmers grew more food than they needed, they had a ___.|A surplus is extra, more than people need. With surplus food, farmers could store it or trade it for other goods.
Because not everyone had to farm, some people could work as ___.|Surplus food meant not everyone had to farm, so some people could work as potters, weavers and traders.
Having different people do different jobs is called ___.|Specialization means people do different jobs and grow skilled at one thing. Then they trade for what they do not make.
Early cities built walls around them mostly for ___.|Thick walls kept out raiders and wild animals, so early cities built walls around them mostly for protection.
The streets of Mohenjo-daro were laid out in a grid, and many houses had ___.|Mohenjo-daro had covered drains along its streets, and many houses had drains for waste water. It was very well planned.
People in Mesopotamia built tall stepped towers of mud brick called ___.|Ziggurats were tall stepped towers at the center of Mesopotamian cities. Their mud bricks were made from river clay.`,
  'civ_class 1': `
Ancient Greece was made up of many independent ___.|Mountains and seas split Greece into small areas, so it grew into many independent city-states, each with its own government.
In Athens, citizens voted on laws themselves. This was an early form of ___.|Democracy means rule by the people. In Athens, citizens voted on laws themselves, an early form of democracy.
In ancient Athens, who could vote?|In Athens, only free men who were citizens could vote. Women, enslaved people and people from other places could not.
The Olympic Games began in ancient ___.|The Olympic Games began in ancient Greece, at Olympia. Athletes from many city-states came to run, wrestle and race.
Sparta was a Greek city-state known for its strong ___.|Sparta trained its boys to be soldiers from a young age, so it was known for its strong army.
Greek thinkers like Socrates asked questions to search for truth. They are called ___.|Philosopher means lover of wisdom in Greek. Philosophers like Socrates asked questions to search for truth.
Many English words, like "telephone" and "geography", come from ___ words.|Tele means far and phone means sound in Greek, so telephone comes from Greek words. Geo, in geography, means earth.
Before it had emperors, Rome was a republic. In a republic, citizens ___.|In a republic, citizens elect leaders to make decisions for them. The United States is a republic too.
The Roman Senate was a group of leaders who ___.|The Roman Senate was a group of leaders who advised and helped make laws. Our word senate comes from it.
Romans built stone channels called ___ to carry water to their cities.|Aqueducts were stone channels that sloped gently downhill, so gravity carried water from far away into Roman cities.
The language of ancient Rome was ___.|The language of ancient Rome was Latin. Spanish, French and Italian grew from it, and English borrowed many Latin words.
Roman roads were so well built that ___.|Romans built roads in deep layers of stone and gravel, so some are still used today, about two thousand years later.
The Romans were skilled builders who used arches and ___.|Roman concrete was made with volcanic ash, which made it very strong. With arches and concrete, Romans built bridges, domes and aqueducts.
Many English words come from Latin. Which English word comes from the Latin word "aqua," meaning water?|Aqua means water, and an aquarium is a tank of water for fish. So aquarium comes from the Latin word aqua.
Paper was first made in ancient ___.|Paper was first made in ancient China, from plant fibers and rags beaten into pulp and dried in thin sheets.
The Silk Road was a set of routes for ___.|The Silk Road was a set of routes for trade between China and the West. Silk, spices and ideas traveled along it.
The Great Wall of China was built mainly to ___.|The Great Wall was built mainly to protect against invaders from the north. Guards in its towers watched for raiders.
Silk is a soft cloth made from the threads of ___.|Silkworms spin cocoons from one long, fine thread. Workers unwind silkworm cocoons and weave the thread into soft silk cloth.
The Chinese thinker Confucius taught that people should ___.|Confucius, a Chinese thinker, taught that people should respect their families and act kindly, so homes and towns would be peaceful.
A family of rulers in China, like the Han, was called a ___.|A dynasty is a family of rulers, with power passed from parent to child. The Han dynasty ruled China about 400 years.`
};
// geo_us 1, the rows built from tables: [question pattern, the slot its answer fills, why template]
const DWHY_P = [
  ['What is the capital of {state}?', 'capital', '{capital} is the capital of {state}. That is the city where the state\'s leaders meet to make its laws.'],
  ['{capital} is the capital of which state?', 'state', '{capital} is the capital of {state}, so {state}\'s leaders meet in {capital} to make the state\'s laws.'],
  ['Which region of the United States is {state} in?', 'region', '{state} is in {where} of the country, so it belongs to the {region} region.'],
  ['Which state shares a border with {state}?', 'neighbor', '{neighbor} and {state} are neighbors. On a map, they touch along a shared border line.']
];
// {where} of the regions template, by region
const DWHY_W = {Northeast: 'the northeast corner', Southeast: 'the southeast corner', Midwest: 'the north-central part', Southwest: 'the southwest part', West: 'the far west'};
let DWHYX = null; // 'skill level|question' -> line, made at the first call
function DWHY(id, it, q) {
  const k = id + ' ' + it.lv, f = it.form || 'choice';
  if (!DWHY_T[k] || q.kind != 'choice' || f != 'choice' && f != 'wide') return;
  if (!DWHYX) { DWHYX = {}; for (const s in DWHY_T) for (const r of DWHY_T[s].trim().split('\n')) { const i = r.indexOf('|'); DWHYX[s + '|' + r.slice(0, i)] = r.slice(i + 1); } }
  let w = DWHYX[k + '|' + it.q] || DWHYX[k + '|' + it.q + '#' + it.a];
  if (!w && k == 'geo_us 1') for (const [p, s, t] of DWHY_P) {
    const n = [], m = new RegExp('^' + p.replace(/[.?]/g, '\\$&').replace(/\{(\w+)\}/g, (_, x) => (n.push(x), '(.+)')) + '$').exec(it.q);
    if (!m) continue;
    const v = {[s]: it.a};
    n.forEach((x, i) => { v[x] = m[i + 1]; });
    v.where = DWHY_W[v.region];
    w = t.replace(/\{(\w+)\}/g, (_, x) => v[x]);
    break;
  }
  if (w) { q.after = w; q.aw = Math.max(0, w.split(' ').length * 400 - 1500); } // about 0.4 s a word at the voice's rate (.88)
}

var DISCWHY_VER='v236'; // last line: the whole file ran (checked by dataReady() before the app starts)
