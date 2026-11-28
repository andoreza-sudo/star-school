/* ---------- WHY-LAB: the Discover "why" lines of Science Lab (world d_lab, grade 3), part teaches (the Discover map loads it) ----------
   Made once from docs/drafts/WHY-LAB-READ.md (status: reviewed owner 2026-11-28, every line approved as written, no notes): each line
   and template word for word, as the owner read it. Spoken by the tablet's voice (no recordings: owner decision 2026-11-28).
   DWHY(id, item, q) (called by bankBuild, 37-bank.js, for every bank question) sets q.after, the line the round says after the answer
   (50-round.js: after the cheer on a right answer; in place of "The answer is ..." after the second miss), and q.aw, the extra time
   before the next question so the line is heard to its end. Only the choice items of the five Science Lab stops get a line (by skill
   and level, then the exact question text); the geo_us 1 rows built from the state tables (d-disc2-soc.js) fill their row type's
   template from the row's question and answer. Sort, match, order and mark items get none. Before the part loads DWHY is not
   defined, so the question is the same, without a line. No data row changes. tools/test.js "WHY-LAB" checks all of it.
   Held back, for the owner: sci_earth 2 #33 (coal, oil and gas, "nonrenewable"). Its approved line names the fuels' age in the very
   words the owner had taken out of Discover (CONTENT-01; PROGRESS: the coal question was reworded for it), so that item keeps
   "The answer is ..." until the owner chooses new words for it. */
// skill and level -> one line per item: question | why
const DWHY_T = {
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
The shape of a bird's beak depends on ___.|A beak is a tool for eating. Strong, thick beaks crack seeds, and long, thin beaks sip nectar from flowers.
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
How many states are in the United States?|The United States has 50 states, and each one has its own star on the flag.`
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
  let w = DWHYX[k + '|' + it.q];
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
