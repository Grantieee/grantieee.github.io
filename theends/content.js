// Everything on the site that changes.
const POSTS = [];
const DAYS = [
  ['1 January', 'Flags, smoke and a website', "Spread the flags out on eleven maps. Started on smarter computer players. Thinned out the gun smoke. Put grass banks and new gaps in Hollowmere. Made this website.", 'shots/hero.jpg'],
  ['31 December', 'Light and legs', "Light that changes with where you stand. Trees that look like trees. Rebuilt the run so his head moves. Opened up a city you can drive round, and gave the airfield a morning.", 'shots/airfield.jpg'],
  ['30 December', 'Enemies that think', "The computer players stopped being stupid. Doors you can push. 27 more guns. A longer high street. Bandages that take time to wrap.", 'shots/estate-duel.jpg'],
  ['29 December', 'Blood in your eyes', "Guns sit in your shoulder now and your cheek touches the stock. Get hit near the face and you have to wipe your eyes. Two new maps, a farm and a chalk pit.", 'art/farm-2.jpg'],
  ['28 December', 'Somewhere to live', "You've got a flat with a closet and a balcony. A phone with apps on it. A highway. All the trees got redrawn. Made Olive Skin late that night.", 'devlog/trees.jpg'],
  ['27 December', '24 updates in one day', "The Boiler House. Hollowmere. A skatepark. A test drive over the bridge. New cars. Petrol bombs. Taking magazines off people you beat. I don't think I slept.", 'shots/boiler.jpg'],
  ['26 December', 'First save of the new version', "40 more guns, all with made up names. Domination and Hot Corner. Hands that hold a pistol the way a person does.", 'shots/guns.jpg'],
  ['25 December', 'Christmas', "Wrote down everything the game needs to be. Sounds, cars and the first maps."],
  ['24 December', 'Looking down on it', "Drew the estate and the high street from above to work out how it should all fit together.", 'art/estate-2.jpg'],
  ['23 December', 'Starting again', "Moved the whole game so it runs in a browser. First drawings of the estate and who lives there.", 'art/estate-1.jpg'],
  ['22 December', 'Three maps', "A gang camp, a trap house and a lighthouse. Also made a song, Don't Fall Behind."],
  ['21 December', 'Fists and finishers', "Fist fights and executions, in a video on everything."],
  ['18 to 20 December', 'Nothing written down', "I was working. I just didn't keep notes."],
  ['17 December', 'Who runs what', "A long call about the crews, how they'd organise, and how to keep fights between players fair."],
  ['16 December', 'Climbing and songs', "Climbing and vaulting. Started the music for the radio."],
  ['15 December', 'The fighting rule', "No fight button. Sprint round a corner into somebody and you both go down. Also indoor gunfights, bleeding, and cars that blow up."],
  ['14 December', 'Story', "Started the story, the songs and a poster."],
  ['13 December', 'A map and a pile of stuff', "First map on a whiteboard, and a list of everything you'd find lying about in it."],
  ['11 December', 'The idea', "Wrote down a game set in London that I'd actually want to play."] ];
const ART = [
  ['The estate', "Where it all started. Everything's damp and somebody's always watching.", 'art/estate-1.jpg', [['art/estate-3.jpg', 'Waiting by the fence'], ['shots/estate-duel.jpg', 'In the game']]],
  ['The Old Stones', "A farm nobody's looked after in years. Guns in the barn.", 'art/farm-1.jpg', [['art/farm-2.jpg', 'Out by the bales'], ['shots/stones.jpg', 'In the game']]],
  ['The YG yard', "Scrap, tarps and a cooking gas sign everyone ignores.", 'art/yard.jpg', [['art/high.jpg', 'The high street'], ['shots/bus-side.jpg', 'In the game']]],
  ['The airfield', "First light, last place you want to be.", 'art/airfield.jpg', [['art/estate-2.jpg', 'Back wall of the estate'], ['shots/airfield.jpg', 'In the game']]] ];
const TOPICS = ['How people move', 'Wounds and healing', 'Recoil and weapons', 'Fighting up close', 'Map design', 'Light and color', 'Sound', 'Animation', 'Towns and roads', 'Smarter enemies', 'Gangs and who runs what', 'Cars', 'Clothes', 'Running well on a small laptop'];
// Songs on the radio: [name, file]. Take the file out and the radio says it is coming soon
const SONGS = [['Olive Skin', 'music/olive-skin.mp4'], ["Don't Fall Behind", 'music/dont-fall-behind.mp4'], ['Nobody Stopping Me', 'music/nobody-stopping-me.mp4'], ['Tatted on Your Wrist', 'music/tatted-on-your-wrist.mp4'], ["Moving Like I'm Famous", 'music/moving-like-im-famous.mp4'], ['Half of It', 'music/half-of-it.mp4'], ['Kangaroobaby 2', 'music/kangaroobaby-2.mp4'], ['I Met Her at Parsons', 'music/i-met-her-at-parsons.mp4']];
const LOVED = ['The Last of Us', 'Uncharted', 'S.T.A.L.K.E.R.', 'Escape from Tarkov', 'Gears of War', 'Halo 3', 'Halo 4', 'Fallout: New Vegas', 'Grand Theft Auto', 'Mortal Kombat', 'Days Gone', 'Project Zomboid', 'Call of Duty: Black Ops 3', 'No More Room in Hell 2', 'Left 4 Dead 2', 'Half-Life 2', 'Abiotic Factor'];
const ARTISTS = ['Pooh Shiesty', 'Justin Bieber', 'Key Glock', 'Sydney Charles', 'Shankz', 'Boy 2000'];
const WATCHED = ['Top Boy: Summerhouse', 'The Sopranos', 'Breaking Bad', 'Oz'];
