/**
 * FactVault AI - Frontend Logic & Duplicate Prevention Engine
 * Version: 6.0.0
 */

const APP_VERSION = "6.0.0";
const DEFAULT_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyJ98UqhbIkbsVjvoLqiqxKNgrWMj5jfHYxv8gWbBnt0JaLClB7iELXfFjK4TsT9ac/exec";
const VERSION_RELOAD_GUARD_KEY = "factvault_last_reload_ts";
const VERSION_RELOAD_COOLDOWN_MS = 60 * 1000;

// Default Seed Data to ensure instant, zero-setup demonstration
const DEFAULT_SEED_FACTS = [
  {
    "id": "FACT-1721850000000",
    "date": "2026-05-22T00:20:05.269Z",
    "factText": "Octopuses have 3 hearts, 9 brains, and blue blood! 🐙💙 Two hearts pump blood to the gills, while one pumps it to the rest of the body. 🌊✨ #FunFact",
    "category": "Octopus",
    "keywords": [
      "octopuses",
      "have",
      "hearts",
      "brains",
      "blue",
      "blood",
      "two",
      "pump",
      "gills",
      "while",
      "one",
      "pumps",
      "rest",
      "body"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1000",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1721858640000",
    "date": "2026-05-23T00:20:05.271Z",
    "factText": "Hummingbirds are the only birds that can fly backwards and upside down! 🐦⚡ Their wings beat up to 80 times per second in a figure-eight pattern. 🤯✨ #FunFact",
    "category": "Hummingbird",
    "keywords": [
      "hummingbirds",
      "only",
      "birds",
      "that",
      "can",
      "fly",
      "backwards",
      "upside",
      "down",
      "their",
      "wings",
      "beat",
      "times",
      "per",
      "second",
      "figureeight",
      "pattern"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1001",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1721867280000",
    "date": "2026-05-24T00:20:05.272Z",
    "factText": "Coral reefs are actually living animal colonies! 🪸🌊 Millions of tiny soft polyps build hard limestone skeletons, creating underwater cities for sea life. ✨ #FunFact",
    "category": "Coral",
    "keywords": [
      "coral",
      "reefs",
      "actually",
      "living",
      "animal",
      "colonies",
      "millions",
      "tiny",
      "soft",
      "polyps",
      "build",
      "hard",
      "limestone",
      "skeletons",
      "creating",
      "underwater",
      "cities",
      "sea",
      "life"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1002",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1721875920000",
    "date": "2026-05-25T00:20:05.274Z",
    "factText": "Honey never spoils! 🍯 Archaeologists found 3,000-year-old honey in Egyptian tombs that is still perfectly edible thanks to its natural chemistry. 👑✨ #FunFact",
    "category": "Honeycomb",
    "keywords": [
      "honey",
      "never",
      "spoils",
      "archaeologists",
      "found",
      "3000yearold",
      "egyptian",
      "tombs",
      "that",
      "still",
      "perfectly",
      "edible",
      "thanks",
      "its",
      "natural",
      "chemistry"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1003",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1721884560000",
    "date": "2026-05-26T00:20:05.275Z",
    "factText": "Flamingos can only eat with their heads upside down! 🦩🙃 Their unique filter-feeding beaks are built to filter food from water only when inverted. 🌊✨ #FunFact",
    "category": "Flamingo",
    "keywords": [
      "flamingos",
      "can",
      "only",
      "eat",
      "their",
      "heads",
      "upside",
      "down",
      "unique",
      "filterfeeding",
      "beaks",
      "built",
      "filter",
      "food",
      "from",
      "water",
      "when",
      "inverted"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1004",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1721893200000",
    "date": "2026-05-27T00:20:05.277Z",
    "factText": "Butterflies taste with their feet! 🦋👣 They have sensors on their legs to quickly check if a leaf is edible before laying eggs on it. 🌿✨ #FunFact",
    "category": "Butterfly",
    "keywords": [
      "butterflies",
      "taste",
      "their",
      "feet",
      "they",
      "have",
      "sensors",
      "legs",
      "quickly",
      "check",
      "leaf",
      "edible",
      "before",
      "laying",
      "eggs"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1005",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1721901840000",
    "date": "2026-05-28T00:20:05.279Z",
    "factText": "Honeybees must visit about 2 million flowers just to make one single pound of honey! 🐝🍯 Talk about some serious collective teamwork. 🌸✨ #FunFact",
    "category": "Honey",
    "keywords": [
      "honeybees",
      "must",
      "visit",
      "about",
      "million",
      "flowers",
      "just",
      "make",
      "one",
      "single",
      "pound",
      "honey",
      "talk",
      "some",
      "serious",
      "collective",
      "teamwork"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1006",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1721910480000",
    "date": "2026-05-29T00:20:05.282Z",
    "factText": "A lion's roar can be heard from up to 5 miles away! 🦁🔊 It's the loudest roar of any big cat species, used to track down pride members and warn rivals. 🤯✨ #FunFact",
    "category": "Lion",
    "keywords": [
      "lions",
      "roar",
      "can",
      "heard",
      "from",
      "miles",
      "away",
      "its",
      "loudest",
      "any",
      "big",
      "cat",
      "species",
      "used",
      "track",
      "down",
      "pride",
      "members",
      "warn",
      "rivals"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1007",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1721919120000",
    "date": "2026-05-30T00:20:05.289Z",
    "factText": "Woodpeckers have a wrap-around tongue that acts as a seatbelt for their brain! 🐦🪵 It wraps around their skull to absorb shock. 🤯✨ #FunFact",
    "category": "Woodpecker",
    "keywords": [
      "woodpeckers",
      "have",
      "wraparound",
      "tongue",
      "that",
      "acts",
      "seatbelt",
      "their",
      "brain",
      "wraps",
      "around",
      "skull",
      "absorb",
      "shock"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1008",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1721927760000",
    "date": "2026-05-31T00:20:05.294Z",
    "factText": "Sea otters have the thickest fur of any animal on Earth! 🦦❄️ They have up to 1 million hairs per square inch to stay warm in freezing waters since they lack blubber. 🌊✨ #FunFact",
    "category": "Sea otter",
    "keywords": [
      "sea",
      "otters",
      "have",
      "thickest",
      "fur",
      "any",
      "animal",
      "earth",
      "they",
      "million",
      "hairs",
      "per",
      "square",
      "inch",
      "stay",
      "warm",
      "freezing",
      "waters",
      "since",
      "lack",
      "blubber"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1009",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1721936400000",
    "date": "2026-06-01T00:20:05.299Z",
    "factText": "Sharks have been on Earth longer than trees! 🦈🌳 They first appeared around 400 million years ago, while trees evolved about 350 million years ago. 🤯✨ #FunFact",
    "category": "Shark",
    "keywords": [
      "sharks",
      "have",
      "been",
      "earth",
      "longer",
      "than",
      "trees",
      "they",
      "first",
      "appeared",
      "around",
      "400",
      "million",
      "years",
      "ago",
      "while",
      "evolved",
      "about",
      "350"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1010",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1721945040000",
    "date": "2026-06-02T00:20:05.303Z",
    "factText": "Platypuses glow a fluorescent cyan-green color under ultraviolet light! 🦆✨ Scientists still aren't entirely sure why they biofluoresce. 🌌🤯 #FunFact",
    "category": "Platypus",
    "keywords": [
      "platypuses",
      "glow",
      "fluorescent",
      "cyangreen",
      "color",
      "under",
      "ultraviolet",
      "light",
      "scientists",
      "still",
      "arent",
      "entirely",
      "sure",
      "why",
      "they",
      "biofluoresce"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1011",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1721953680000",
    "date": "2026-06-03T00:20:05.305Z",
    "factText": "Dolphins sleep with one eye open! 🐬👀 They keep half of their brain awake at all times to breathe and stay alert for predators. 🌊✨ #FunFact",
    "category": "Dolphin",
    "keywords": [
      "dolphins",
      "sleep",
      "one",
      "eye",
      "open",
      "they",
      "keep",
      "half",
      "their",
      "brain",
      "awake",
      "all",
      "times",
      "breathe",
      "stay",
      "alert",
      "predators"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1012",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1721962320000",
    "date": "2026-06-04T00:20:05.309Z",
    "factText": "Owls don't have eyeballs! 🦉👀 Instead, they have long, immobile eye tubes supported by bony structures. They have to turn their entire head to look around! 🤯✨ #FunFact",
    "category": "Owl",
    "keywords": [
      "owls",
      "dont",
      "have",
      "eyeballs",
      "instead",
      "they",
      "long",
      "immobile",
      "eye",
      "tubes",
      "supported",
      "bony",
      "structures",
      "turn",
      "their",
      "entire",
      "head",
      "look",
      "around"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1013",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1721970960000",
    "date": "2026-06-05T00:20:05.311Z",
    "factText": "Cheetahs can't roar! They purr, hiss, and make chirping sounds like birds to communicate with each other. 🐆🐦⬛✨ #FunFact",
    "category": "Cheetah",
    "keywords": [
      "cheetahs",
      "cant",
      "roar",
      "they",
      "purr",
      "hiss",
      "make",
      "chirping",
      "sounds",
      "like",
      "birds",
      "communicate",
      "each",
      "other"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1014",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1721979600000",
    "date": "2026-06-06T00:20:05.315Z",
    "factText": "Elephants are the only mammals that can't jump! 🐘❌ Their heavy bone structure & downward-pointing ankle muscles keep their feet firmly on the ground. 🌎✨ #FunFact",
    "category": "Elephant",
    "keywords": [
      "elephants",
      "only",
      "mammals",
      "that",
      "cant",
      "jump",
      "their",
      "heavy",
      "bone",
      "structure",
      "downwardpointing",
      "ankle",
      "muscles",
      "keep",
      "feet",
      "firmly",
      "ground"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1015",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1721988240000",
    "date": "2026-06-07T00:20:05.319Z",
    "factText": "Kangaroos cannot walk backwards! 🦘❌ Their large, muscular tails and long feet make it physically impossible to move in reverse. Always moving forward! ✨ #FunFact",
    "category": "Kangaroo",
    "keywords": [
      "kangaroos",
      "cannot",
      "walk",
      "backwards",
      "their",
      "large",
      "muscular",
      "tails",
      "long",
      "feet",
      "make",
      "physically",
      "impossible",
      "move",
      "reverse",
      "always",
      "moving",
      "forward"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1016",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1721996880000",
    "date": "2026-06-08T00:20:05.323Z",
    "factText": "Sloths can hold their breath longer than dolphins can! 🦥💨 By slowing down their heart rate, they can survive underwater for up to 40 minutes. 🌊🤯 #FunFact",
    "category": "Sloth",
    "keywords": [
      "sloths",
      "can",
      "hold",
      "their",
      "breath",
      "longer",
      "than",
      "dolphins",
      "slowing",
      "down",
      "heart",
      "rate",
      "they",
      "survive",
      "underwater",
      "minutes"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1017",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722005520000",
    "date": "2026-06-09T00:20:05.327Z",
    "factText": "Chameleons don't change color to blend in—they do it to regulate temperature and communicate! 🦎🎨 True emotional expression! ✨ #FunFact",
    "category": "Chameleons",
    "keywords": [
      "chameleons",
      "dont",
      "change",
      "color",
      "blend",
      "inthey",
      "regulate",
      "temperature",
      "communicate",
      "true",
      "emotional",
      "expression"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1018",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722014160000",
    "date": "2026-06-10T00:20:05.331Z",
    "factText": "Seahorses mate for life and hold tails when traveling so they don't get separated in rough currents! 🐴🌊 True ocean romance. 💕✨ #FunFact",
    "category": "Seahorse",
    "keywords": [
      "seahorses",
      "mate",
      "life",
      "hold",
      "tails",
      "when",
      "traveling",
      "they",
      "dont",
      "get",
      "separated",
      "rough",
      "currents",
      "true",
      "ocean",
      "romance"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1019",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722022800000",
    "date": "2026-06-11T00:20:05.336Z",
    "factText": "Watermelons are actually classified as botanically a fruit AND a vegetable! 🍉🥗 They belong to the same gourd family as cucumbers and pumpkins. 🤯✨ #FunFact",
    "category": "Watermelon",
    "keywords": [
      "watermelons",
      "actually",
      "classified",
      "botanically",
      "fruit",
      "vegetable",
      "they",
      "belong",
      "same",
      "gourd",
      "family",
      "cucumbers",
      "pumpkins"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1020",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722031440000",
    "date": "2026-06-12T00:20:05.340Z",
    "factText": "A group of flamingos is called a flamboyance! 🦩✨ These colorful birds perfectly earn their flashy name when they gather together. 💖🌟 #FunFact",
    "category": "Animals",
    "keywords": [
      "group",
      "flamingos",
      "called",
      "flamboyance",
      "these",
      "colorful",
      "birds",
      "perfectly",
      "earn",
      "their",
      "flashy",
      "name",
      "when",
      "they",
      "gather",
      "together"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1021",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722040080000",
    "date": "2026-06-13T00:20:05.346Z",
    "factText": "Crows can remember individual human faces and will hold grudges against people who mistreat them! 🐦⬛🧠 They even pass the info down to their chicks. 🤯✨ #FunFact",
    "category": "Animals",
    "keywords": [
      "crows",
      "can",
      "remember",
      "individual",
      "human",
      "faces",
      "will",
      "hold",
      "grudges",
      "against",
      "people",
      "who",
      "mistreat",
      "them",
      "they",
      "even",
      "pass",
      "info",
      "down",
      "their",
      "chicks"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1022",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722048720000",
    "date": "2026-06-14T00:20:05.352Z",
    "factText": "Hummingbirds are the only birds that can fly backwards! 🐦💨 Their wings can rotate in a full circle, letting them hover and move in any direction. 🤯✨ #FunFact",
    "category": "Animals",
    "keywords": [
      "hummingbirds",
      "only",
      "birds",
      "that",
      "can",
      "fly",
      "backwards",
      "their",
      "wings",
      "rotate",
      "full",
      "circle",
      "letting",
      "them",
      "hover",
      "move",
      "any",
      "direction"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1023",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722057360000",
    "date": "2026-06-15T00:20:05.357Z",
    "factText": "Sea turtles can cry salty tears! 🐢💧 They do this to excrete excess salt from their bodies, not because they're sad. Nature's built-in goggles! 🌊✨ #FunFact",
    "category": "Animals",
    "keywords": [
      "sea",
      "turtles",
      "can",
      "cry",
      "salty",
      "tears",
      "they",
      "this",
      "excrete",
      "excess",
      "salt",
      "from",
      "their",
      "bodies",
      "not",
      "because",
      "theyre",
      "sad",
      "natures",
      "builtin",
      "goggles"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1024",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722066000000",
    "date": "2026-06-16T00:20:05.363Z",
    "factText": "Sea turtles can cry salty tears! 🐢💧 They do this to excrete excess salt from their bodies, not because they're sad. Nature's built-in goggles! 🌊✨ #FunFact",
    "category": "Animals",
    "keywords": [
      "sea",
      "turtles",
      "can",
      "cry",
      "salty",
      "tears",
      "they",
      "this",
      "excrete",
      "excess",
      "salt",
      "from",
      "their",
      "bodies",
      "not",
      "because",
      "theyre",
      "sad",
      "natures",
      "builtin",
      "goggles"
    ],
    "similarityScore": 1,
    "status": "Duplicate (Flagged)",
    "keepNoteId": "KEEP-1025",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722074640000",
    "date": "2026-06-17T00:20:05.366Z",
    "factText": "Sloths take up to a month to completely digest a leaf! 🦥🍃 #FunFact",
    "category": "Animals",
    "keywords": [
      "sloths",
      "take",
      "month",
      "completely",
      "digest",
      "leaf"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1026",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722083280000",
    "date": "2026-06-18T00:20:05.375Z",
    "factText": "Sea otters hold hands while sleeping so they don't drift apart! 🦦💞 They float on their backs in groups called rafts. True love on the water! 🌊✨ #FunFact",
    "category": "Animals",
    "keywords": [
      "sea",
      "otters",
      "hold",
      "hands",
      "while",
      "sleeping",
      "they",
      "dont",
      "drift",
      "apart",
      "float",
      "their",
      "backs",
      "groups",
      "called",
      "rafts",
      "true",
      "love",
      "water"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1027",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722091920000",
    "date": "2026-06-19T00:20:05.380Z",
    "factText": "Wombats have cube-shaped poop! 💩📐 It keeps the droppings from rolling away so they can mark their territory. 🤯✨ #FunFact",
    "category": "Animals",
    "keywords": [
      "wombats",
      "have",
      "cubeshaped",
      "poop",
      "keeps",
      "droppings",
      "from",
      "rolling",
      "away",
      "they",
      "can",
      "mark",
      "their",
      "territory"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1028",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722100560000",
    "date": "2026-06-20T00:20:05.386Z",
    "factText": "Polar bears have black skin under their white fur! 🐻❄️🖤 Their fur is actually translucent, reflecting light to blend into the snow. ❄️✨ #FunFact",
    "category": "Science",
    "keywords": [
      "polar",
      "bears",
      "have",
      "black",
      "skin",
      "under",
      "their",
      "white",
      "fur",
      "actually",
      "translucent",
      "reflecting",
      "light",
      "blend",
      "into",
      "snow"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1029",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722109200000",
    "date": "2026-06-21T00:20:05.394Z",
    "factText": "Penguins can launch themselves up to 9 feet out of the water to land on ice! 🐧🚀 They use air bubbles trapped in their feathers to gain speed. 🤯✨ #FunFact",
    "category": "Science",
    "keywords": [
      "penguins",
      "can",
      "launch",
      "themselves",
      "feet",
      "out",
      "water",
      "land",
      "ice",
      "they",
      "use",
      "air",
      "bubbles",
      "trapped",
      "their",
      "feathers",
      "gain",
      "speed"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1030",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722117840000",
    "date": "2026-06-22T00:20:05.400Z",
    "factText": "The tongue of a blue whale weighs more than an entire adult elephant! 🐋🐘 That is one massive muscle. Deep ocean wonders! 🌊✨ #FunFact",
    "category": "Animals",
    "keywords": [
      "tongue",
      "blue",
      "whale",
      "weighs",
      "more",
      "than",
      "entire",
      "adult",
      "elephant",
      "that",
      "one",
      "massive",
      "muscle",
      "deep",
      "ocean",
      "wonders"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1031",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722126480000",
    "date": "2026-06-23T00:20:05.409Z",
    "factText": "Flamingos are actually born gray! 🦩 Their pink color comes from pigments in the brine shrimp and algae they eat. You truly are what you eat! 🍤✨ #FunFact",
    "category": "Animals",
    "keywords": [
      "flamingos",
      "actually",
      "born",
      "gray",
      "their",
      "pink",
      "color",
      "comes",
      "from",
      "pigments",
      "brine",
      "shrimp",
      "algae",
      "they",
      "eat",
      "truly",
      "what"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1032",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722135120000",
    "date": "2026-06-24T00:20:05.416Z",
    "factText": "Bananas are the only fruit that can cure stress and anxiety! 🍌 Just kidding, but they do contain Vitamin B6 which helps regulate your mood. ☀️✨ #FunFact",
    "category": "Food & Nature",
    "keywords": [
      "bananas",
      "only",
      "fruit",
      "that",
      "can",
      "cure",
      "stress",
      "anxiety",
      "just",
      "kidding",
      "they",
      "contain",
      "vitamin",
      "which",
      "helps",
      "regulate",
      "your",
      "mood"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1033",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722143760000",
    "date": "2026-06-25T00:20:05.423Z",
    "factText": "Cheetahs can’t roar—they purr just like house cats! 🐆🔊 They also make chirping sounds like birds to find each other. 🤯✨ #FunFact",
    "category": "Animals",
    "keywords": [
      "cheetahs",
      "cant",
      "roarthey",
      "purr",
      "just",
      "like",
      "house",
      "cats",
      "they",
      "also",
      "make",
      "chirping",
      "sounds",
      "birds",
      "find",
      "each",
      "other"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1034",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722152400000",
    "date": "2026-06-26T00:20:05.430Z",
    "factText": "Koalas have unique fingerprints that are virtually identical to human ones! 🐨🔬 Even under an electron microscope, they're tough to tell apart. 🤯✨ #FunFact",
    "category": "Animals",
    "keywords": [
      "koalas",
      "have",
      "unique",
      "fingerprints",
      "that",
      "virtually",
      "identical",
      "human",
      "ones",
      "even",
      "under",
      "electron",
      "microscope",
      "theyre",
      "tough",
      "tell",
      "apart"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1035",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722161040000",
    "date": "2026-06-27T00:20:05.439Z",
    "factText": "Pineapples take nearly three years to grow and mature! 🍍 It takes patience to grow just a single fruit on the plant. Totally worth the wait! ☀️✨ #FunFact",
    "category": "Food & Nature",
    "keywords": [
      "pineapples",
      "take",
      "nearly",
      "three",
      "years",
      "grow",
      "mature",
      "takes",
      "patience",
      "just",
      "single",
      "fruit",
      "plant",
      "totally",
      "worth",
      "wait"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1036",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722169680000",
    "date": "2026-06-28T00:20:05.447Z",
    "factText": "Sloths take up to a month to completely digest a single leaf! 🦥🍃 They have a specialized four-chambered stomach to process their slow meals. 🤯✨ #FunFact",
    "category": "Animals",
    "keywords": [
      "sloths",
      "take",
      "month",
      "completely",
      "digest",
      "single",
      "leaf",
      "they",
      "have",
      "specialized",
      "fourchambered",
      "stomach",
      "process",
      "their",
      "slow",
      "meals"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1037",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722178320000",
    "date": "2026-06-29T00:20:05.455Z",
    "factText": "Honeybees can recognize human faces! 🐝👩🦰 They use a configuration of features just like we do to remember friendly people. 🤯✨ #FunFact",
    "category": "Food & Nature",
    "keywords": [
      "honeybees",
      "can",
      "recognize",
      "human",
      "faces",
      "they",
      "use",
      "configuration",
      "features",
      "just",
      "like",
      "remember",
      "friendly",
      "people"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1038",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722186960000",
    "date": "2026-06-30T00:20:05.464Z",
    "factText": "A day on Jupiter is only 10 hours long! 🪐 Even though it’s the biggest planet in our solar system, it spins the fastest. Talk about a quick day! 🚀✨ #FunFact",
    "category": "Space",
    "keywords": [
      "day",
      "jupiter",
      "only",
      "hours",
      "long",
      "even",
      "though",
      "its",
      "biggest",
      "planet",
      "our",
      "solar",
      "system",
      "spins",
      "fastest",
      "talk",
      "about",
      "quick"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1039",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722195600000",
    "date": "2026-07-01T00:20:05.471Z",
    "factText": "Cows have best friends and get stressed out when they are separated! 🐄💞 True friendship exists in the pasture. 🌾✨ #FunFact",
    "category": "Animals",
    "keywords": [
      "cows",
      "have",
      "best",
      "friends",
      "get",
      "stressed",
      "out",
      "when",
      "they",
      "separated",
      "true",
      "friendship",
      "exists",
      "pasture"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1040",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722204240000",
    "date": "2026-07-02T00:20:05.481Z",
    "factText": "Pigs are incredibly smart and can actually play video games using their snouts! 🐷🎮 They even have their own joystick preferences. Gamers of the farm! 🌾✨ #FunFact",
    "category": "Animals",
    "keywords": [
      "pigs",
      "incredibly",
      "smart",
      "can",
      "actually",
      "play",
      "video",
      "games",
      "using",
      "their",
      "snouts",
      "they",
      "even",
      "have",
      "own",
      "joystick",
      "preferences",
      "gamers",
      "farm"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1041",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722212880000",
    "date": "2026-07-03T00:20:05.489Z",
    "factText": "Chewing gum while peeling onions can prevent you from crying! 🧅🍬 It forces you to breathe through your mouth, dispersing the gas. 🤯✨ #FunFact",
    "category": "Food & Nature",
    "keywords": [
      "chewing",
      "gum",
      "while",
      "peeling",
      "onions",
      "can",
      "prevent",
      "from",
      "crying",
      "forces",
      "breathe",
      "through",
      "your",
      "mouth",
      "dispersing",
      "gas"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1042",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722221520000",
    "date": "2026-07-04T00:20:05.498Z",
    "factText": "Sea otters have a built-in pouch near their armpits to store their favorite rocks! 🦦🪨 It's their very own tool kit. Truly adorable! ✨ #FunFact",
    "category": "Animals",
    "keywords": [
      "sea",
      "otters",
      "have",
      "builtin",
      "pouch",
      "near",
      "their",
      "armpits",
      "store",
      "favorite",
      "rocks",
      "its",
      "very",
      "own",
      "tool",
      "kit",
      "truly",
      "adorable"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1043",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722230160000",
    "date": "2026-07-05T00:20:05.508Z",
    "factText": "A day on Venus is longer than a year on Venus! 🪐 It takes longer to rotate once on its axis than it does to complete one orbit around the Sun. 🤯✨ #FunFact",
    "category": "Space",
    "keywords": [
      "day",
      "venus",
      "longer",
      "than",
      "year",
      "takes",
      "rotate",
      "once",
      "its",
      "axis",
      "does",
      "complete",
      "one",
      "orbit",
      "around",
      "sun"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1044",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722238800000",
    "date": "2026-07-06T00:20:05.516Z",
    "factText": "Wombats are the only animals with cube-shaped poop! 🧱 It stops it from rolling away so they can mark territory. 🦦✨ #FunFact",
    "category": "Animals",
    "keywords": [
      "wombats",
      "only",
      "animals",
      "cubeshaped",
      "poop",
      "stops",
      "from",
      "rolling",
      "away",
      "they",
      "can",
      "mark",
      "territory"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1045",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722247440000",
    "date": "2026-07-07T00:20:05.527Z",
    "factText": "The first computer bug was a real moth! 🦋 In 1947, engineers found it stuck in a relay component of the Harvard Mark II computer. Talk about a literal glitch! 💻✨ #FunFact",
    "category": "Tech",
    "keywords": [
      "first",
      "computer",
      "bug",
      "real",
      "moth",
      "1947",
      "engineers",
      "found",
      "stuck",
      "relay",
      "component",
      "harvard",
      "mark",
      "talk",
      "about",
      "literal",
      "glitch"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1046",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722256080000",
    "date": "2026-07-08T00:20:05.537Z",
    "factText": "A single cloud can weigh more than 1 million pounds! ☁️🐘 That’s about 100 elephants floating over your head. Talk about heavy lifting! 🌧️✨ #FunFact",
    "category": "Animals",
    "keywords": [
      "single",
      "cloud",
      "can",
      "weigh",
      "more",
      "than",
      "million",
      "pounds",
      "thats",
      "about",
      "100",
      "elephants",
      "floating",
      "over",
      "your",
      "head",
      "talk",
      "heavy",
      "lifting"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1047",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722264720000",
    "date": "2026-07-09T00:20:05.541Z",
    "factText": "Chameleons don't change color to blend in—they do it to regulate temperature and communicate! 🦎🎨 True emotional expression! ✨ #FunFact",
    "category": "Science",
    "keywords": [
      "chameleons",
      "dont",
      "change",
      "color",
      "blend",
      "inthey",
      "regulate",
      "temperature",
      "communicate",
      "true",
      "emotional",
      "expression"
    ],
    "similarityScore": 1,
    "status": "Duplicate (Flagged)",
    "keepNoteId": "KEEP-1048",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722273360000",
    "date": "2026-07-10T00:20:05.553Z",
    "factText": "Before eraser pads were invented, people used rolled-up pieces of white bread to rub out pencil marks! 🍞✏️ Talk about a tasty mistake! 🤯✨ #FunFact",
    "category": "Food & Nature",
    "keywords": [
      "before",
      "eraser",
      "pads",
      "invented",
      "people",
      "used",
      "rolledup",
      "pieces",
      "white",
      "bread",
      "rub",
      "out",
      "pencil",
      "marks",
      "talk",
      "about",
      "tasty",
      "mistake"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1049",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722282000000",
    "date": "2026-07-11T00:20:05.564Z",
    "factText": "A full NASA space suit costs about $12 million! 👨🚀🚀 And 70% of that cost is just for the backpack and control module. Talk about an expensive outfit! 🌌✨ #FunFact",
    "category": "Animals",
    "keywords": [
      "full",
      "nasa",
      "space",
      "suit",
      "costs",
      "about",
      "million",
      "that",
      "cost",
      "just",
      "backpack",
      "control",
      "module",
      "talk",
      "expensive",
      "outfit"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1050",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722290640000",
    "date": "2026-07-12T00:20:05.573Z",
    "factText": "A day on Venus is longer than a year on Venus! 🪐 It takes longer to rotate once on its axis than it does to complete one orbit around the Sun. 🤯✨ #FunFact",
    "category": "Space",
    "keywords": [
      "day",
      "venus",
      "longer",
      "than",
      "year",
      "takes",
      "rotate",
      "once",
      "its",
      "axis",
      "does",
      "complete",
      "one",
      "orbit",
      "around",
      "sun"
    ],
    "similarityScore": 1,
    "status": "Duplicate (Flagged)",
    "keepNoteId": "KEEP-1051",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722299280000",
    "date": "2026-07-13T00:20:05.585Z",
    "factText": "Squirrels plant thousands of new trees each year simply by forgetting where they buried their acorns! 🐿️🌳 Nature's accidental gardeners. ✨ #FunFact",
    "category": "Science",
    "keywords": [
      "squirrels",
      "plant",
      "thousands",
      "new",
      "trees",
      "each",
      "year",
      "simply",
      "forgetting",
      "where",
      "they",
      "buried",
      "their",
      "acorns",
      "natures",
      "accidental",
      "gardeners"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1052",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722307920000",
    "date": "2026-07-14T00:20:05.585Z",
    "factText": "Octopuses have three hearts, nine brains, and blue blood! 🐙💙 Two hearts pump blood to the gills, while the third pumps it to the rest of the body. 🌊✨ #FunFact",
    "category": "Animals",
    "keywords": [
      "octopuses",
      "have",
      "three",
      "hearts",
      "nine",
      "brains",
      "blue",
      "blood",
      "two",
      "pump",
      "gills",
      "while",
      "third",
      "pumps",
      "rest",
      "body"
    ],
    "similarityScore": 0.824,
    "status": "Duplicate (Flagged)",
    "keepNoteId": "KEEP-1053",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722316560000",
    "date": "2026-07-15T00:20:05.596Z",
    "factText": "A day on Venus is longer than a year on Venus! 🪐 It takes longer to rotate once on its axis than to complete one orbit around the Sun. 🤯✨ #FunFact",
    "category": "Space",
    "keywords": [
      "day",
      "venus",
      "longer",
      "than",
      "year",
      "takes",
      "rotate",
      "once",
      "its",
      "axis",
      "complete",
      "one",
      "orbit",
      "around",
      "sun"
    ],
    "similarityScore": 0.941,
    "status": "Duplicate (Flagged)",
    "keepNoteId": "KEEP-1054",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722325200000",
    "date": "2026-07-16T00:20:05.602Z",
    "factText": "Wombats are the only animals whose poop is cube-shaped! 🧱 This keeps it from rolling away so they can mark their territory. 🦦✨ #FunFact",
    "category": "Animals",
    "keywords": [
      "wombats",
      "only",
      "animals",
      "whose",
      "poop",
      "cubeshaped",
      "this",
      "keeps",
      "from",
      "rolling",
      "away",
      "they",
      "can",
      "mark",
      "their",
      "territory"
    ],
    "similarityScore": 0.671,
    "status": "Duplicate (Flagged)",
    "keepNoteId": "KEEP-1055",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722333840000",
    "date": "2026-07-17T00:20:05.613Z",
    "factText": "Flamingos aren't born pink! 🦩 They're actually gray and turn pink from eating shrimp and algae. 🦐✨ Talk about a glowing diet! #FunFact",
    "category": "Animals",
    "keywords": [
      "flamingos",
      "arent",
      "born",
      "pink",
      "theyre",
      "actually",
      "gray",
      "turn",
      "from",
      "eating",
      "shrimp",
      "algae",
      "talk",
      "about",
      "glowing",
      "diet"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1056",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722342480000",
    "date": "2026-07-18T00:20:05.624Z",
    "factText": "The total weight of all the ants on Earth is roughly equal to the total weight of all humans! 🐜🌍 Talk about a tiny superpower! 💪✨ #FunFact",
    "category": "Science",
    "keywords": [
      "total",
      "weight",
      "all",
      "ants",
      "earth",
      "roughly",
      "equal",
      "humans",
      "talk",
      "about",
      "tiny",
      "superpower"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1057",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722351120000",
    "date": "2026-07-19T00:20:05.631Z",
    "factText": "Cows have best friends and get stressed out when they are separated! 🐄💞 True friendship exists in the pasture. 🌾✨ #FunFact",
    "category": "Animals",
    "keywords": [
      "cows",
      "have",
      "best",
      "friends",
      "get",
      "stressed",
      "out",
      "when",
      "they",
      "separated",
      "true",
      "friendship",
      "exists",
      "pasture"
    ],
    "similarityScore": 1,
    "status": "Duplicate (Flagged)",
    "keepNoteId": "KEEP-1058",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722359760000",
    "date": "2026-07-20T00:20:05.636Z",
    "factText": "Sloths can hold their breath longer than dolphins can! 🦥💨 They can slow their heart rate down to survive underwater for up to 40 minutes! 🌊🤯 #FunFact",
    "category": "Animals",
    "keywords": [
      "sloths",
      "can",
      "hold",
      "their",
      "breath",
      "longer",
      "than",
      "dolphins",
      "they",
      "slow",
      "heart",
      "rate",
      "down",
      "survive",
      "underwater",
      "minutes"
    ],
    "similarityScore": 0.875,
    "status": "Duplicate (Flagged)",
    "keepNoteId": "KEEP-1059",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722368400000",
    "date": "2026-07-21T00:20:05.647Z",
    "factText": "Sea otters hold hands while sleeping so they don't drift apart! 🦦💞 Truly the cutest sleep safety protocol ever. 🌊✨ #FunFact",
    "category": "Animals",
    "keywords": [
      "sea",
      "otters",
      "hold",
      "hands",
      "while",
      "sleeping",
      "they",
      "dont",
      "drift",
      "apart",
      "truly",
      "cutest",
      "sleep",
      "safety",
      "protocol",
      "ever"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1060",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722377040000",
    "date": "2026-07-22T00:20:05.648Z",
    "factText": "Honey never spoils! 🍯 Archaeologists have found 3,000-year-old pots of honey in Egyptian tombs that are still perfectly edible. 🍯✨ #FunFact",
    "category": "Food & Nature",
    "keywords": [
      "honey",
      "never",
      "spoils",
      "archaeologists",
      "have",
      "found",
      "3000yearold",
      "pots",
      "egyptian",
      "tombs",
      "that",
      "still",
      "perfectly",
      "edible"
    ],
    "similarityScore": 0.669,
    "status": "Duplicate (Flagged)",
    "keepNoteId": "KEEP-1061",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722385680000",
    "date": "2026-07-23T00:20:05.658Z",
    "factText": "Did you know? 🍌 Bananas are technically berries, but strawberries aren't! 🍓 Mind = blown. 🤯 #FunFact #DailyFact",
    "category": "Food & Nature",
    "keywords": [
      "bananas",
      "technically",
      "berries",
      "strawberries",
      "arent",
      "mind",
      "blown",
      "dailyfact"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1062",
    "source": "Google Keep FunFacts List"
  },
  {
    "id": "FACT-1722394320000",
    "date": "2026-07-24T00:20:05.668Z",
    "factText": "Fun fact: Wombat poop is cube-shaped! 🧱 It stops it from rolling away so they can mark their territory. 🦦✨ #FunFact",
    "category": "Animals",
    "keywords": [
      "fun",
      "wombat",
      "poop",
      "cubeshaped",
      "stops",
      "from",
      "rolling",
      "away",
      "they",
      "can",
      "mark",
      "their",
      "territory"
    ],
    "similarityScore": 0,
    "status": "Posted",
    "keepNoteId": "KEEP-1063",
    "source": "Google Keep FunFacts List"
  }
];

class FactVaultApp {
  constructor() {
    this.version = APP_VERSION;
    this.facts = [];
    this.settings = {
      apiKey: "",
      scriptUrl: DEFAULT_SCRIPT_URL,
      googleClientId: "",
      strictnessThreshold: 0.65
    };

    // Pagination & Category Chips State
    this.pageSize = 24;
    this.currentPage = 1;
    this.showAllCategoryChips = false;
    this.currentSpotlightFact = null;

    // Admin Authentication State (strictly allowlisted, session/memory only)
    this.isAdmin = false;
    this.adminUser = null;
    this.adminIdToken = null;
    this.adminSecret = null;
    this.allowedAdminEmails = Object.freeze(["briandivacox@gmail.com"]);

    // Version Watcher State
    this._versionCheckInterval = null;

    this.init();
  }

  init() {
    this.loadSettings();
    this.loadFacts();
    this.checkAdminSession();
    this.initGoogleIdentityServices();
    this.setupAdminEventListeners();
    this.setupModalListeners();
    this.setupEventListeners();
    this.renderCategoryFilters();
    this.renderDashboard();
    this.renderFactLog();
    this.syncFactsFromCloud();
    this.initVersionWatcher();
  }

  // ==========================================================================
  // Security Helpers: Strict HTML Escaping & Safe URL Check
  // ==========================================================================

  escapeHtml(value) {
    return String(value === null || value === undefined ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  isSafeHttpsUrl(url) {
    if (!url || typeof url !== "string") return false;
    try {
      const parsed = new URL(url, window.location.origin);
      return parsed.protocol === "https:";
    } catch (_) {
      return false;
    }
  }

  // ==========================================================================
  // Stale-Tab Auto-Reload & Version Watcher Protocol
  // ==========================================================================

  initVersionWatcher() {
    const checkVersion = async (allowVisibleForceReload = true) => {
      try {
        const res = await fetch(`version.json?t=${Date.now()}`, { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (!data || !data.version || data.version === APP_VERSION) return;

        const lastReload = parseInt(localStorage.getItem(VERSION_RELOAD_GUARD_KEY) || "0", 10);
        const now = Date.now();
        if (now - lastReload < VERSION_RELOAD_COOLDOWN_MS) {
          return; // 60-second anti-loop guard
        }

        const shouldReload = document.visibilityState === "hidden" || (allowVisibleForceReload && data.forceReload === true);
        if (shouldReload) {
          localStorage.setItem(VERSION_RELOAD_GUARD_KEY, String(now));
          window.location.reload();
        } else {
          this.showToast(`New FactVault v${data.version} available. Refreshing soon...`, "info");
        }
      } catch (_) {
        // Offline or local file mode — fail silently
      }
    };

    checkVersion(true);

    document.addEventListener("visibilitychange", () => {
      checkVersion(true);
    });

    this._versionCheckInterval = window.setInterval(() => {
      checkVersion(true);
    }, 5 * 60 * 1000);
  }

  // ==========================================================================
  // Settings Storage & Authenticated Cloud Sync
  // ==========================================================================

  loadSettings() {
    const saved = localStorage.getItem("factvault_settings");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === "object") {
          this.settings = { ...this.settings, ...parsed };
        }
      } catch (e) {
        console.error("Error loading settings:", e);
      }
    }

    // Only apply default Script URL if none is saved (preserve custom user scriptUrl!)
    if (!this.settings.scriptUrl || typeof this.settings.scriptUrl !== "string" || !this.settings.scriptUrl.trim()) {
      this.settings.scriptUrl = DEFAULT_SCRIPT_URL;
    }

    // Carry forward any legacy client ID key if not yet in settings
    if (!this.settings.googleClientId) {
      const legacyClientId = localStorage.getItem("factvault_google_client_id");
      if (legacyClientId) {
        this.settings.googleClientId = legacyClientId.trim();
      }
    }

    const strictVal = Number(this.settings.strictnessThreshold);
    if (!Number.isFinite(strictVal) || strictVal < 0.4 || strictVal > 0.95) {
      this.settings.strictnessThreshold = 0.65;
    }

    // Update settings DOM inputs
    const apiKeyInput = document.getElementById("settingApiKey");
    const scriptUrlInput = document.getElementById("settingScriptUrl");
    const clientIdInput = document.getElementById("settingGoogleClientId");
    const strictInput = document.getElementById("settingStrictness");
    const strictLabel = document.getElementById("strictnessVal");

    if (apiKeyInput) apiKeyInput.value = this.settings.apiKey || "";
    if (scriptUrlInput) scriptUrlInput.value = this.settings.scriptUrl || "";
    if (clientIdInput) clientIdInput.value = this.settings.googleClientId || "";
    if (strictInput) strictInput.value = Math.round(this.settings.strictnessThreshold * 100);
    if (strictLabel) strictLabel.textContent = `${Math.round(this.settings.strictnessThreshold * 100)}%`;

    this.updateStatusBadge();
  }

  async saveSettings() {
    if (!this.isAdmin) {
      this.showToast("Admin sign-in required to modify settings.", "danger");
      return;
    }

    const apiKeyEl = document.getElementById("settingApiKey");
    const scriptUrlEl = document.getElementById("settingScriptUrl");
    const clientIdEl = document.getElementById("settingGoogleClientId");
    const strictEl = document.getElementById("settingStrictness");

    this.settings.apiKey = apiKeyEl ? apiKeyEl.value.trim() : "";
    this.settings.scriptUrl = scriptUrlEl ? scriptUrlEl.value.trim() : "";
    this.settings.googleClientId = clientIdEl ? clientIdEl.value.trim() : "";
    const sliderPct = strictEl ? parseInt(strictEl.value, 10) : 65;
    this.settings.strictnessThreshold = Math.min(0.95, Math.max(0.40, (Number.isFinite(sliderPct) ? sliderPct : 65) / 100));

    localStorage.setItem("factvault_settings", JSON.stringify(this.settings));
    if (this.settings.googleClientId) {
      localStorage.setItem("factvault_google_client_id", this.settings.googleClientId);
      this.initGoogleIdentityServices();
    } else {
      localStorage.removeItem("factvault_google_client_id");
    }

    this.updateStatusBadge();

    if (this.settings.scriptUrl && this.settings.apiKey) {
      try {
        const res = await this.postToAppsScript({
          action: "saveSetting",
          key: "GEMINI_API_KEY",
          value: this.settings.apiKey
        });
        if (res && res.success) {
          this.showToast("Settings saved locally and synced to Google Sheet!", "success");
          return;
        }
        this.showToast(`Saved locally. Cloud sync notice: ${(res && res.error) || "Auth required on backend."}`, "warning");
        return;
      } catch (err) {
        console.warn("Could not sync key to Google Sheet:", err);
        this.showToast("Saved locally. Cloud sync unreachable right now.", "warning");
        return;
      }
    }

    this.showToast("Settings saved successfully!", "success");
  }

  async postToAppsScript(payload) {
    if (!this.settings.scriptUrl) {
      throw new Error("Apps Script Web App URL is not configured.");
    }
    const bodyPayload = { ...payload };
    if (this.adminIdToken && !bodyPayload.idToken) {
      bodyPayload.idToken = this.adminIdToken;
    }
    if (this.adminSecret && !bodyPayload.adminSecret) {
      bodyPayload.adminSecret = this.adminSecret;
    }

    // Use text/plain to prevent CORS preflight failure against Google Apps Script Web Apps
    const res = await fetch(this.settings.scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(bodyPayload)
    });
    const text = await res.text();
    try {
      return JSON.parse(text);
    } catch (_) {
      return { success: false, error: `Unexpected backend response (HTTP ${res.status})` };
    }
  }

  updateStatusBadge() {
    const pill = document.getElementById("systemStatusPill");
    const text = document.getElementById("statusText");
    if (!pill || !text) return;

    if (this.settings.scriptUrl) {
      pill.style.background = "rgba(6, 182, 212, 0.15)";
      pill.style.borderColor = "rgba(6, 182, 212, 0.3)";
      pill.style.color = "#06b6d4";
      text.textContent = "Google Sheet API Connected";
    } else {
      pill.style.background = "rgba(16, 185, 129, 0.1)";
      pill.style.borderColor = "rgba(16, 185, 129, 0.2)";
      pill.style.color = "#10b981";
      text.textContent = "Local Vault Storage Mode";
    }
  }

  loadFacts() {
    const saved = localStorage.getItem("factvault_facts");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length >= 1) {
          this.facts = parsed;
        } else {
          this.facts = [...DEFAULT_SEED_FACTS];
          this.saveFacts();
        }
      } catch (e) {
        this.facts = [...DEFAULT_SEED_FACTS];
        this.saveFacts();
      }
    } else {
      this.facts = [...DEFAULT_SEED_FACTS];
      this.saveFacts();
    }
  }

  async syncFactsFromCloud(notifyUser = false) {
    const mergeWithBaseline = (incomingList) => {
      const merged = [...DEFAULT_SEED_FACTS];
      const knownTexts = new Set(merged.map(f => this.normalizeText(f.factText)));
      for (const f of incomingList) {
        if (!f || !f.factText) continue;
        const norm = this.normalizeText(f.factText);
        if (norm && !knownTexts.has(norm)) {
          merged.push(f);
          knownTexts.add(norm);
        }
      }
      return merged;
    };

    // 1. Try live Google Sheet Web App first
    if (this.settings.scriptUrl) {
      try {
        const res = await fetch(`${this.settings.scriptUrl}?action=getFacts`);
        if (res.ok) {
          const data = await res.json();
          if (data && data.success && Array.isArray(data.facts) && data.facts.length > 0) {
            this.facts = mergeWithBaseline(data.facts);
            this.saveFacts();
            this.renderCategoryFilters();
            this.renderDashboard();
            this.renderFactLog();
            if (notifyUser) {
              this.showToast(`Synced ${this.facts.length} facts from Google Sheet.`, "success");
            }
            return;
          }
        }
      } catch (err) {
        console.warn("Live Google Sheet fetch fallback to data/facts.json:", err);
      }
    }

    // 2. Fallback to bundled data/facts.json
    try {
      const localRes = await fetch("data/facts.json");
      if (localRes.ok) {
        const localData = await localRes.json();
        if (Array.isArray(localData) && localData.length > 0) {
          this.facts = mergeWithBaseline(localData);
          this.saveFacts();
          this.renderCategoryFilters();
          this.renderDashboard();
          this.renderFactLog();
          if (notifyUser) {
            this.showToast(`Loaded ${this.facts.length} facts from local archive.`, "info");
          }
        }
      }
    } catch (_) {}
  }

  saveFacts() {
    localStorage.setItem("factvault_facts", JSON.stringify(this.facts));
  }

  // ==========================================================================
  // Duplicate Prevention Algorithm Engine
  // ==========================================================================

  normalizeText(text) {
    if (!text) return "";
    let clean = text
      .toLowerCase()
      .replace(/[^\w\s]/gi, "")
      .replace(/\s+/g, " ")
      .trim();

    const numMap = {
      "zero": "0", "one": "1", "two": "2", "three": "3", "four": "4",
      "five": "5", "six": "6", "seven": "7", "eight": "8", "nine": "9",
      "ten": "10", "twenty": "20", "thirty": "30", "forty": "40",
      "fifty": "50", "sixty": "60", "seventy": "70", "eighty": "80",
      "ninety": "90", "hundred": "100", "thousand": "1000", "million": "1000000"
    };
    return clean.split(" ").map(w => numMap[w] || w).join(" ");
  }

  stemWord(word) {
    if (!word || word.length < 4) return word;
    if (word.endsWith("iness")) return word.slice(0, -5) + "y";
    if (word.endsWith("ness"))  return word.slice(0, -4);
    if (word.endsWith("ment"))  return word.slice(0, -4);
    if (word.endsWith("tion"))  return word.slice(0, -4);
    if (word.endsWith("able"))  return word.slice(0, -4);
    if (word.endsWith("ible"))  return word.slice(0, -4);
    if (word.endsWith("ing"))   return word.length > 6 ? word.slice(0, -3) : word;
    if (word.endsWith("ied"))   return word.slice(0, -3) + "y";
    if (word.endsWith("ies"))   return word.slice(0, -3) + "y";
    if (word.endsWith("ed"))    return word.length > 5 ? word.slice(0, -2) : word;
    if (word.endsWith("ly"))    return word.slice(0, -2);
    if (word.endsWith("er"))    return word.length > 5 ? word.slice(0, -2) : word;
    if (word.endsWith("est"))   return word.length > 5 ? word.slice(0, -3) : word;
    if (word.endsWith("es"))    return word.slice(0, -2);
    if (word.endsWith("s"))     return word.length > 4 ? word.slice(0, -1) : word;
    return word;
  }

  extractKeywords(text) {
    const stopWords = new Set([
      "a", "an", "the", "and", "or", "but", "in", "on", "at", "to", "for", "with",
      "by", "about", "against", "between", "into", "through", "during", "before",
      "after", "above", "below", "from", "up", "down", "in", "out", "of", "off",
      "over", "under", "again", "further", "then", "once", "here", "there", "when",
      "where", "why", "how", "all", "any", "both", "each", "few", "more", "most",
      "other", "some", "such", "no", "nor", "not", "only", "own", "same", "so",
      "than", "too", "very", "is", "are", "was", "were", "be", "been", "being",
      "have", "has", "had", "do", "does", "did", "fact", "you", "know", "that", "funfact"
    ]);

    const words = this.normalizeText(text).split(" ");
    const stemmed = words.filter(w => w.length > 2 && !stopWords.has(w)).map(w => this.stemWord(w));
    return Array.from(new Set(stemmed));
  }

  calculateLevenshteinSimilarity(s1, s2) {
    if (s1 === s2) return 1.0;
    if (!s1 || !s2) return 0.0;

    const len1 = s1.length;
    const len2 = s2.length;
    const track = Array(len2 + 1).fill(null).map(() => Array(len1 + 1).fill(null));

    for (let i = 0; i <= len1; i += 1) track[0][i] = i;
    for (let j = 0; j <= len2; j += 1) track[j][0] = j;

    for (let j = 1; j <= len2; j += 1) {
      for (let i = 1; i <= len1; i += 1) {
        const indicator = s1[i - 1] === s2[j - 1] ? 0 : 1;
        track[j][i] = Math.min(
          track[j][i - 1] + 1,
          track[j - 1][i] + 1,
          track[j - 1][i - 1] + indicator
        );
      }
    }

    const distance = track[len2][len1];
    const maxLen = Math.max(len1, len2);
    return 1 - (distance / maxLen);
  }

  calculateJaccardOverlap(arr1, arr2) {
    if (!arr1 || !arr2 || arr1.length === 0 || arr2.length === 0) return 0.0;
    const set1 = new Set(arr1);
    const set2 = new Set(arr2);
    
    let intersectionCount = 0;
    set1.forEach(item => {
      if (set2.has(item)) intersectionCount++;
    });

    const unionCount = new Set([...set1, ...set2]).size;
    return unionCount === 0 ? 0.0 : intersectionCount / unionCount;
  }

  buildKeywordIndex() {
    const index = new Map();
    for (let i = 0; i < this.facts.length; i++) {
      const item = this.facts[i];
      const combinedText = `${item.factText || ""} ${Array.isArray(item.keywords) ? item.keywords.join(" ") : (item.keywords || "")}`;
      const kws = this.extractKeywords(combinedText);
      for (let j = 0; j < kws.length; j++) {
        const kw = kws[j];
        if (!index.has(kw)) index.set(kw, []);
        index.get(kw).push(i);
      }
    }
    return index;
  }

  checkDuplicate(targetFactText) {
    const cleanTarget = this.normalizeText(targetFactText);
    const targetKeywords = this.extractKeywords(targetFactText);

    if (!cleanTarget) {
      return {
        isDuplicate: false,
        score: 0,
        exactMatch: false,
        levScore: 0,
        keywordScore: 0,
        closestMatch: null,
        details: "Empty text"
      };
    }

    const keywordIndex = this.buildKeywordIndex();
    const candidateIndices = new Set();
    for (const kw of targetKeywords) {
      const matches = keywordIndex.get(kw);
      if (matches) {
        for (const idx of matches) candidateIndices.add(idx);
      }
    }

    let maxCombinedScore = 0;
    let bestMatch = null;
    let bestLev = 0;
    let bestKeyword = 0;

    for (let i = 0; i < this.facts.length; i++) {
      const item = this.facts[i];
      const cleanItem = this.normalizeText(item.factText);

      if (cleanTarget === cleanItem) {
        return {
          isDuplicate: true,
          score: 1.0,
          exactMatch: true,
          levScore: 1.0,
          keywordScore: 1.0,
          closestMatch: item,
          details: `Exact match found with Fact ID ${item.id}`
        };
      }

      if (!candidateIndices.has(i)) {
        continue;
      }

      const lev = this.calculateLevenshteinSimilarity(cleanTarget, cleanItem);
      const itemKeywords = this.extractKeywords(item.factText);
      const jaccard = this.calculateJaccardOverlap(targetKeywords, itemKeywords);

      let matchingKeywordCount = 0;
      const targetSet = new Set(targetKeywords);
      itemKeywords.forEach(k => {
        if (targetSet.has(k)) matchingKeywordCount++;
      });

      let combined = Math.max(lev, jaccard);
      const minKwLen = Math.min(targetKeywords.length, itemKeywords.length);
      if (minKwLen > 0) {
        if (matchingKeywordCount >= 3) {
          const densityScore = matchingKeywordCount / minKwLen;
          combined = Math.max(combined, 0.55 + (densityScore * 0.45));
        } else if (matchingKeywordCount === 2) {
          const densityScore = matchingKeywordCount / minKwLen;
          if (densityScore >= 0.40) {
            combined = Math.max(combined, 0.50 + (densityScore * 0.40));
          }
        }
      }

      if (combined > maxCombinedScore) {
        maxCombinedScore = combined;
        bestMatch = item;
        bestLev = lev;
        bestKeyword = jaccard;
      }
    }

    // Honor configured strictness slider cleanly (40%–95%) without clamping down to 50%
    const rawThreshold = Number(this.settings.strictnessThreshold);
    const threshold = Number.isFinite(rawThreshold)
      ? Math.min(0.95, Math.max(0.40, rawThreshold))
      : 0.65;
    const isDup = maxCombinedScore >= threshold;

    return {
      isDuplicate: isDup,
      score: maxCombinedScore,
      exactMatch: false,
      levScore: bestLev,
      keywordScore: bestKeyword,
      closestMatch: bestMatch,
      details: isDup
        ? `Flagged duplicate (Score ${(maxCombinedScore * 100).toFixed(1)}% >= Threshold ${(threshold * 100).toFixed(0)}%)`
        : `Unique fact (Highest match score ${(maxCombinedScore * 100).toFixed(1)}% < Threshold ${(threshold * 100).toFixed(0)}%)`
    };
  }

  // ==========================================================================
  // Real Analytics (Uniqueness % & Consecutive Days Streak)
  // ==========================================================================

  isDuplicateStatus(status) {
    const s = String(status || "").toLowerCase();
    return s.includes("duplicate") || s === "archived";
  }

  computeDailyStreak(activeFacts) {
    const dayNumbers = new Set();
    for (const f of activeFacts) {
      if (!f || !f.date) continue;
      const d = new Date(f.date);
      if (Number.isNaN(d.getTime())) continue;
      const dayKey = Math.floor(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) / 86400000);
      dayNumbers.add(dayKey);
    }
    if (dayNumbers.size === 0) return { current: 0, longest: 0 };

    const sortedDesc = Array.from(dayNumbers).sort((a, b) => b - a);
    let current = 1;
    for (let i = 1; i < sortedDesc.length; i++) {
      if (sortedDesc[i - 1] - sortedDesc[i] === 1) {
        current++;
      } else {
        break;
      }
    }

    let longest = 1;
    let run = 1;
    for (let i = 1; i < sortedDesc.length; i++) {
      if (sortedDesc[i - 1] - sortedDesc[i] === 1) {
        run++;
        if (run > longest) longest = run;
      } else {
        run = 1;
      }
    }
    return { current, longest };
  }

  getCategoryCounts() {
    const counts = new Map();
    for (const f of this.facts) {
      const cat = String(f.category || "General").trim() || "General";
      counts.set(cat, (counts.get(cat) || 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => {
      if (b[1] !== a[1]) return b[1] - a[1];
      return a[0].localeCompare(b[0]);
    });
  }

  // ==========================================================================
  // Event Listeners
  // ==========================================================================

  setupEventListeners() {
    const syncBtn = document.getElementById("syncBtn");
    if (syncBtn) {
      syncBtn.addEventListener("click", () => this.syncFactsFromCloud(true));
    }

    // Tab switching with Admin Security Guard
    document.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const tabTarget = e.currentTarget.dataset.tab;

        if (tabTarget === "settings" && !this.isAdmin) {
          this.showToast("Admin access required. Please sign in with Google.", "danger");
          return;
        }

        document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
        document.querySelectorAll(".tab-content").forEach(c => {
          c.classList.remove("active");
          if (c.id === "settings" && !this.isAdmin) {
            c.style.display = "none";
          }
        });

        e.currentTarget.classList.add("active");
        const targetEl = document.getElementById(tabTarget);
        if (targetEl) {
          targetEl.classList.add("active");
          targetEl.style.display = "block";
        }
      });
    });

    // View All button on Dashboard
    const viewAllBtn = document.getElementById("viewAllFactsBtn");
    if (viewAllBtn) {
      viewAllBtn.addEventListener("click", () => {
        const tab = document.querySelector('.tab-btn[data-tab="factLog"]');
        if (tab) tab.click();
      });
    }

    // Spotlight Copy button
    const spotlightCopyBtn = document.getElementById("spotlightCopyBtn");
    if (spotlightCopyBtn) {
      spotlightCopyBtn.addEventListener("click", () => {
        if (this.currentSpotlightFact) {
          this.copyFactForGoogleTasks(this.currentSpotlightFact.factText);
        }
      });
    }

    // Search and Filter inputs (reset pagination to page 1)
    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        this.currentPage = 1;
        this.renderFactLog();
      });
    }

    const catFilter = document.getElementById("categoryFilter");
    if (catFilter) {
      catFilter.addEventListener("change", () => {
        this.currentPage = 1;
        this.syncCategoryChipSelection();
        this.renderFactLog();
      });
    }

    const statusFilter = document.getElementById("statusFilter");
    if (statusFilter) {
      statusFilter.addEventListener("change", () => {
        this.currentPage = 1;
        this.renderFactLog();
      });
    }

    // Settings slider
    const strictSlider = document.getElementById("settingStrictness");
    if (strictSlider) {
      strictSlider.addEventListener("input", (e) => {
        const label = document.getElementById("strictnessVal");
        if (label) label.textContent = `${e.target.value}%`;
      });
    }

    const saveSettingsBtn = document.getElementById("saveSettingsBtn");
    if (saveSettingsBtn) {
      saveSettingsBtn.addEventListener("click", () => this.saveSettings());
    }

    const resetDataBtn = document.getElementById("resetDataBtn");
    if (resetDataBtn) {
      resetDataBtn.addEventListener("click", () => {
        this.openConfirmModal({
          title: "🔄 Reload 64 Baseline Facts?",
          message: "This resets local storage to the 64 historical baseline facts until your next cloud sync. Continue?",
          confirmText: "Reload Baseline",
          confirmVariant: "btn-danger",
          onConfirm: () => {
            this.facts = [...DEFAULT_SEED_FACTS];
            this.saveFacts();
            this.currentPage = 1;
            this.renderCategoryFilters();
            this.renderDashboard();
            this.renderFactLog();
            this.showToast("64 baseline historical facts reloaded into Fact Vault.", "success");
          }
        });
      });
    }

    // Duplicate Checker Button
    const runCheckBtn = document.getElementById("runCheckBtn");
    if (runCheckBtn) {
      runCheckBtn.addEventListener("click", () => this.runDuplicateCheckSandbox());
    }

    // Manual Fact Addition (Dark-Mode Modal Composer)
    const addManualBtn = document.getElementById("addManualFactBtn");
    if (addManualBtn) {
      addManualBtn.addEventListener("click", () => this.openManualFactModal());
    }

    // Dashboard Quick Generate
    const dashQuickGen = document.getElementById("dashGenerateQuickBtn");
    if (dashQuickGen) {
      dashQuickGen.addEventListener("click", () => {
        const genTab = document.querySelector('.tab-btn[data-tab="generator"]');
        if (genTab) genTab.click();
        this.runGeminiGenerator();
      });
    }

    // Gemini Generator Tab Button
    const genFactBtn = document.getElementById("genFactBtn");
    if (genFactBtn) {
      genFactBtn.addEventListener("click", () => this.runGeminiGenerator());
    }
  }

  // ==========================================================================
  // Dynamic Category Filter Chips & Dropdown
  // ==========================================================================

  renderCategoryFilters() {
    const entries = this.getCategoryCounts();
    const selectEl = document.getElementById("categoryFilter");
    const chipsBar = document.getElementById("categoryChipsBar");
    const currentSelection = selectEl ? selectEl.value : "ALL";

    if (selectEl) {
      selectEl.innerHTML = "";
      const allOpt = document.createElement("option");
      allOpt.value = "ALL";
      allOpt.textContent = `All Categories (${entries.length})`;
      selectEl.appendChild(allOpt);

      const alphaEntries = [...entries].sort((a, b) => a[0].localeCompare(b[0]));
      for (const [cat, count] of alphaEntries) {
        const opt = document.createElement("option");
        opt.value = cat;
        opt.textContent = `${cat} (${count})`;
        selectEl.appendChild(opt);
      }

      const validSelection = currentSelection === "ALL" || entries.some(([cat]) => cat === currentSelection);
      selectEl.value = validSelection ? currentSelection : "ALL";
    }

    if (chipsBar) {
      chipsBar.innerHTML = "";
      const activeCat = selectEl ? selectEl.value : "ALL";

      const makeChip = (label, value, count, isActive) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `category-chip${isActive ? " active" : ""}`;
        btn.dataset.category = value;

        const nameSpan = document.createElement("span");
        nameSpan.textContent = label;
        btn.appendChild(nameSpan);

        const countSpan = document.createElement("span");
        countSpan.className = "chip-count";
        countSpan.textContent = String(count);
        btn.appendChild(countSpan);

        btn.addEventListener("click", () => {
          if (selectEl) selectEl.value = value;
          this.currentPage = 1;
          this.syncCategoryChipSelection();
          this.renderFactLog();
        });
        return btn;
      };

      chipsBar.appendChild(makeChip("All", "ALL", this.facts.length, activeCat === "ALL"));

      const maxInitialChips = 10;
      const visibleEntries = this.showAllCategoryChips ? entries : entries.slice(0, maxInitialChips);
      for (const [cat, count] of visibleEntries) {
        chipsBar.appendChild(makeChip(cat, cat, count, activeCat === cat));
      }

      // Ensure currently active chip is always visible even when collapsed
      if (!this.showAllCategoryChips && activeCat !== "ALL" && !visibleEntries.some(([c]) => c === activeCat)) {
        const found = entries.find(([c]) => c === activeCat);
        if (found) {
          chipsBar.appendChild(makeChip(found[0], found[0], found[1], true));
        }
      }

      if (entries.length > maxInitialChips) {
        const toggleBtn = document.createElement("button");
        toggleBtn.type = "button";
        toggleBtn.className = "category-chip chip-toggle";
        toggleBtn.textContent = this.showAllCategoryChips
          ? "Show Fewer Categories"
          : `+${entries.length - maxInitialChips} More Categories`;
        toggleBtn.addEventListener("click", () => {
          this.showAllCategoryChips = !this.showAllCategoryChips;
          this.renderCategoryFilters();
        });
        chipsBar.appendChild(toggleBtn);
      }
    }
  }

  syncCategoryChipSelection() {
    const selectEl = document.getElementById("categoryFilter");
    const activeCat = selectEl ? selectEl.value : "ALL";
    const chips = document.querySelectorAll("#categoryChipsBar .category-chip[data-category]");
    chips.forEach(chip => {
      chip.classList.toggle("active", chip.dataset.category === activeCat);
    });
  }

  // ==========================================================================
  // Dashboard, Today's Fact Spotlight & Paginated Fact Log Renderers
  // ==========================================================================

  formatDateLabel(rawDate) {
    if (!rawDate) return "Unknown date";
    const d = new Date(rawDate);
    if (Number.isNaN(d.getTime())) return String(rawDate);
    return d.toLocaleDateString("en-US", {
      month: "short", day: "numeric", year: "numeric"
    });
  }

  renderDashboard() {
    const total = this.facts.length;
    const activeFacts = this.facts.filter(f => !this.isDuplicateStatus(f.status));

    // Real Uniqueness Rate
    const uniquenessPct = total > 0
      ? ((activeFacts.length / total) * 100).toFixed(1).replace(/\.0$/, "")
      : "100";

    // Real Consecutive Daily Posting Streak
    const streak = this.computeDailyStreak(activeFacts);

    // Top Category across active facts (fallback all facts)
    const catSource = activeFacts.length > 0 ? activeFacts : this.facts;
    const catCounts = {};
    catSource.forEach(f => {
      const c = f.category || "General";
      catCounts[c] = (catCounts[c] || 0) + 1;
    });
    let topCat = "General";
    let maxCount = 0;
    Object.keys(catCounts).forEach(cat => {
      if (catCounts[cat] > maxCount) {
        maxCount = catCounts[cat];
        topCat = cat;
      }
    });

    const totalEl = document.getElementById("statTotalFacts");
    const uniqEl = document.getElementById("statUniquenessRate");
    const streakEl = document.getElementById("statStreak");
    const topCatEl = document.getElementById("statTopCategory");

    if (totalEl) totalEl.textContent = String(total);
    if (uniqEl) {
      uniqEl.textContent = `${uniquenessPct}%`;
      uniqEl.title = `${activeFacts.length} unique active / ${total} total tracked`;
    }
    if (streakEl) {
      streakEl.textContent = `${streak.current} ${streak.current === 1 ? "Day" : "Days"}`;
      streakEl.title = `Current streak: ${streak.current} days • Best streak: ${streak.longest} days`;
    }
    if (topCatEl) {
      topCatEl.textContent = topCat;
      topCatEl.title = `${topCat} (${maxCount} facts)`;
    }

    const sortedActive = [...activeFacts].sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));

    // Featured "Today's Fact" Hero Spotlight
    this.renderTodaySpotlight(sortedActive[0] || this.facts[0] || null);

    // Render Recent 3 Facts (following Today's Spotlight when > 3 facts exist)
    const container = document.getElementById("dashboardRecentGrid");
    if (!container) return;
    container.innerHTML = "";

    const recent = sortedActive.length > 3 ? sortedActive.slice(1, 4) : sortedActive.slice(0, 3);
    if (recent.length === 0) {
      container.innerHTML = `<div class="empty-state"><div class="empty-icon">📭</div><p>No fun facts recorded yet.</p></div>`;
      return;
    }

    recent.forEach(fact => {
      container.appendChild(this.createFactCardElement(fact));
    });
  }

  renderTodaySpotlight(fact) {
    this.currentSpotlightFact = fact;
    const catEl = document.getElementById("spotlightCategory");
    const dateEl = document.getElementById("spotlightDate");
    const textEl = document.getElementById("spotlightFactText");
    const kwEl = document.getElementById("spotlightKeywords");
    const srcEl = document.getElementById("spotlightSource");

    if (!fact) {
      if (catEl) catEl.textContent = "General";
      if (dateEl) dateEl.textContent = "--";
      if (textEl) textEl.textContent = "No fun facts logged yet. Generate one with Gemini!";
      if (kwEl) kwEl.innerHTML = "";
      if (srcEl) srcEl.textContent = "Ready for Google Tasks sync";
      return;
    }

    if (catEl) catEl.textContent = fact.category || "General";
    if (dateEl) dateEl.textContent = `📅 ${this.formatDateLabel(fact.date)}`;
    if (textEl) textEl.textContent = fact.factText || "";
    if (srcEl) srcEl.textContent = `Source: ${fact.source || "Gemini"} • Google Tasks Ready`;

    if (kwEl) {
      kwEl.innerHTML = "";
      const kws = Array.isArray(fact.keywords) ? fact.keywords.slice(0, 6) : [];
      kws.forEach(k => {
        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = `#${k}`;
        kwEl.appendChild(tag);
      });
    }
  }

  renderFactLog() {
    const container = document.getElementById("fullFactGrid");
    const countEl = document.getElementById("factLogCount");
    const paginationEl = document.getElementById("factLogPagination");
    if (!container) return;

    container.innerHTML = "";

    const query = (document.getElementById("searchInput")?.value || "").toLowerCase().trim();
    const catFilter = document.getElementById("categoryFilter")?.value || "ALL";
    const statusFilter = document.getElementById("statusFilter")?.value || "ALL";

    const sortedFacts = [...this.facts].sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
    const filtered = sortedFacts.filter(fact => {
      const fText = String(fact.factText || "").toLowerCase();
      const fCat = String(fact.category || "General").toLowerCase();
      const matchQuery = !query ||
        fText.includes(query) ||
        fCat.includes(query) ||
        (Array.isArray(fact.keywords) && fact.keywords.some(k => String(k).toLowerCase().includes(query)));

      const matchCat = catFilter === "ALL" || (fact.category || "General") === catFilter;
      const matchStatus = statusFilter === "ALL" || fact.status === statusFilter;

      return matchQuery && matchCat && matchStatus;
    });

    if (countEl) {
      countEl.textContent = `${filtered.length} ${filtered.length === 1 ? "fact" : "facts"}`;
    }

    if (filtered.length === 0) {
      container.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1;"><div class="empty-icon">🔍</div><p>No matching fun facts found.</p></div>`;
      if (paginationEl) paginationEl.innerHTML = "";
      return;
    }

    // Paginate cleanly at 24 cards per page
    const totalPages = Math.max(1, Math.ceil(filtered.length / this.pageSize));
    if (this.currentPage > totalPages) this.currentPage = totalPages;
    if (this.currentPage < 1) this.currentPage = 1;

    const startIdx = (this.currentPage - 1) * this.pageSize;
    const endIdx = Math.min(startIdx + this.pageSize, filtered.length);
    const pageItems = filtered.slice(startIdx, endIdx);

    const frag = document.createDocumentFragment();
    pageItems.forEach(fact => {
      frag.appendChild(this.createFactCardElement(fact));
    });
    container.appendChild(frag);

    this.renderPagination(paginationEl, filtered.length, startIdx + 1, endIdx, totalPages);
  }

  renderPagination(container, totalItems, startNum, endNum, totalPages) {
    if (!container) return;
    container.innerHTML = "";

    const summary = document.createElement("div");
    summary.className = "pagination-summary";
    summary.textContent = `Showing ${startNum}–${endNum} of ${totalItems} facts • Page ${this.currentPage} of ${totalPages}`;
    container.appendChild(summary);

    if (totalPages <= 1) return;

    const controls = document.createElement("div");
    controls.className = "pagination-controls";

    const goToPage = (targetPage) => {
      this.currentPage = targetPage;
      this.renderFactLog();
      const factLogSec = document.getElementById("factLog");
      if (factLogSec) {
        factLogSec.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "page-btn";
    prevBtn.textContent = "← Prev";
    prevBtn.disabled = this.currentPage <= 1;
    prevBtn.addEventListener("click", () => goToPage(this.currentPage - 1));
    controls.appendChild(prevBtn);

    // Build compact page list with ellipses
    const pages = new Set([1, totalPages, this.currentPage]);
    for (let offset = -1; offset <= 1; offset++) {
      const p = this.currentPage + offset;
      if (p > 1 && p < totalPages) pages.add(p);
    }
    const sortedPages = Array.from(pages).sort((a, b) => a - b);

    let lastPage = 0;
    for (const p of sortedPages) {
      if (lastPage && p - lastPage > 1) {
        const ell = document.createElement("span");
        ell.className = "page-ellipsis";
        ell.textContent = "…";
        controls.appendChild(ell);
      }
      const pBtn = document.createElement("button");
      pBtn.type = "button";
      pBtn.className = `page-btn${p === this.currentPage ? " active" : ""}`;
      pBtn.textContent = String(p);
      pBtn.setAttribute("aria-label", `Page ${p}`);
      if (p === this.currentPage) pBtn.setAttribute("aria-current", "page");
      pBtn.addEventListener("click", () => goToPage(p));
      controls.appendChild(pBtn);
      lastPage = p;
    }

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "page-btn";
    nextBtn.textContent = "Next →";
    nextBtn.disabled = this.currentPage >= totalPages;
    nextBtn.addEventListener("click", () => goToPage(this.currentPage + 1));
    controls.appendChild(nextBtn);

    container.appendChild(controls);
  }

  createFactCardElement(fact) {
    const card = document.createElement("div");
    card.className = "fact-card";

    const dateFormatted = this.formatDateLabel(fact.date);
    const safeCategory = this.escapeHtml(fact.category || "General");
    const safeStatus = this.escapeHtml(fact.status || "Posted");
    const safeDate = this.escapeHtml(dateFormatted);
    const safeSource = this.escapeHtml(fact.source || "Gemini");
    const safeFactText = this.escapeHtml(fact.factText || "");
    const safeId = this.escapeHtml(String(fact.id || "").replace("FACT-", ""));
    const isDup = this.isDuplicateStatus(fact.status);

    const keywordsArr = Array.isArray(fact.keywords) ? fact.keywords : [];
    const keywordsHtml = keywordsArr
      .slice(0, 8)
      .map(k => `<span class="tag">#${this.escapeHtml(k)}</span>`)
      .join("");

    const repeatCountVal = fact.repeatCount
      ? (typeof fact.repeatCount === "number" ? fact.repeatCount : parseInt(String(fact.repeatCount).replace(/[^\d]/g, ""), 10))
      : 0;
    const repeatBadgeHtml = Number.isFinite(repeatCountVal) && repeatCountVal > 1
      ? `<span class="badge badge-status-dup">🔁 ${repeatCountVal}x Repeated</span>`
      : "";

    card.innerHTML = `
      <div class="fact-meta">
        <span class="badge badge-cat">${safeCategory}</span>
        <span class="badge ${isDup ? "badge-status-dup" : "badge-status"}">${safeStatus}</span>
        ${repeatBadgeHtml}
      </div>
      <div class="fact-date">📅 ${safeDate} • ${safeSource}</div>
      <div class="fact-text">"${safeFactText}"</div>
      <div class="fact-keywords">${keywordsHtml}</div>
      <div class="fact-card-footer">
        <span style="font-size: 0.75rem; color: var(--text-muted);">ID: ${safeId}</span>
        <button type="button" class="btn btn-secondary btn-sm copy-btn">📋 Copy for Google Tasks</button>
      </div>
    `;

    card.querySelector(".copy-btn").addEventListener("click", () => {
      this.copyFactForGoogleTasks(fact.factText || "");
    });

    return card;
  }

  async copyFactForGoogleTasks(rawText) {
    let text = String(rawText || "").trim();
    if (!text) return;
    if (!text.toLowerCase().includes("#funfact")) {
      text += " #funfact";
    }
    try {
      await navigator.clipboard.writeText(text);
      this.showToast("Fact copied to clipboard for Google Tasks & social!", "success");
    } catch (_) {
      this.showToast("Clipboard unavailable in this browser context.", "warning");
    }
  }

  // ==========================================================================
  // Sandbox Duplicate Checker
  // ==========================================================================

  runDuplicateCheckSandbox() {
    const input = document.getElementById("checkerInput").value.trim();
    if (!input) {
      this.showToast("Please enter fact text to analyze.", "warning");
      return;
    }

    const report = this.checkDuplicate(input);

    const scoreMeter = document.getElementById("meterScore");
    const statusText = document.getElementById("meterStatus");
    const detailsText = document.getElementById("meterDetails");

    const percentage = Math.round(report.score * 100);
    scoreMeter.textContent = `${percentage}%`;
    detailsText.textContent = report.details;

    if (report.isDuplicate) {
      scoreMeter.className = "score-number text-danger";
      statusText.className = "score-status text-danger";
      statusText.textContent = "❌ Flagged as Duplicate";
    } else if (percentage > 40) {
      scoreMeter.className = "score-number text-warning";
      statusText.className = "score-status text-warning";
      statusText.textContent = "⚠️ Moderate Similarity";
    } else {
      scoreMeter.className = "score-number text-success";
      statusText.className = "score-status text-success";
      statusText.textContent = "✅ 100% Unique Fact";
    }

    document.getElementById("chkExact").textContent = report.exactMatch ? "MATCH FOUND" : "Clean";
    document.getElementById("chkLev").textContent = `${Math.round(report.levScore * 100)}%`;
    document.getElementById("chkKeyword").textContent = `${Math.round(report.keywordScore * 100)}%`;
    document.getElementById("chkMatchId").textContent = report.closestMatch
      ? `${report.closestMatch.id} ("${String(report.closestMatch.factText || "").substring(0, 30)}...")`
      : "None";
  }

  // ==========================================================================
  // Gemini AI Fact Generator
  // ==========================================================================

  async runGeminiGenerator() {
    const card = document.getElementById("genResultCard");
    card.style.display = "block";
    document.getElementById("genFactText").textContent = "⚡ Contacting Gemini AI & running duplicate verification...";

    let candidate = null;
    if (this.settings.apiKey) {
      try {
        const topicAreas = [
          "Deep Ocean Biology & Bioluminescence", "Quantum Physics & Particle Science", "Volcanology & Geological Wonders",
          "Meteorology & Extreme Weather", "Entomology & Insect Behavior", "Mycology & Fungi Facts",
          "Botany & Carnivorous Plants", "Genetics & DNA Discoveries", "Paleontology & Prehistoric Life",
          "Astronomy & Exoplanets", "Black Holes & Neutron Stars", "Mars & Planetary Exploration",
          "Ancient Calendars & Timekeeping", "Ancient History & Archaeology", "Medieval Engineering & Castles",
          "Ancient Rome & Greece", "Viking Age & Norse Myths", "Cold War Secrets & Spy Tech",
          "Ancient Egypt & Pharaohs", "Aztec & Mayan Civilizations", "Silk Road & Trade History",
          "Neuroscience & Brain Quirks", "Sleep Science & Dreams", "Human Senses & Perception",
          "Psychology & Optical Illusions", "Medicine & Surgery History", "Food Chemistry & Culinary Trivia",
          "Linguistics & Word Origins", "Art History & Famous Forgeries", "Music Theory & Instrument Origins",
          "Film History & Silent Movies", "World Architecture & Megastructures", "Aviation & Air Travel History",
          "Cryptography & Code Breaking", "Sports World Records & Oddities", "Mathematics & Number Theory"
        ];
        const randomTopic = topicAreas[Math.floor(Math.random() * topicAreas.length)];
        const recentSample = this.facts.slice(-30).map(f => `- ${f.factText}`).join("\n");
        const prompt = `Generate 1 daily fun fact for social media and Google Tasks.
CONSTRAINTS:
1. Must be UNDER 180 CHARACTERS total.
2. Simple, easy, fun tone with 1-2 emojis.
3. Must end with #funfact
4. TOPIC DIRECTION: Focus specifically on: ${randomTopic}
5. Do NOT generate anything similar to previously used facts:\n${recentSample}
Return raw JSON format: {"factText": "... #funfact", "category": "${randomTopic.split(" ")[0]}", "keywords": ["k1","k2"]}`;

        const modelsToTry = [
          "gemini-2.5-flash",
          "gemini-2.5-pro",
          "gemini-2.5-flash-lite",
          "gemini-flash-lite-latest"
        ];
        for (const modelName of modelsToTry) {
          try {
            const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${encodeURIComponent(this.settings.apiKey)}`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
            });
            if (res.ok) {
              const data = await res.json();
              const parts = data?.candidates?.[0]?.content?.parts || [];
              const textPart = parts.find(p => p && typeof p.text === "string" && !p.thought) || parts[parts.length - 1];
              const rawText = (textPart?.text || "").replace(/```json/gi, "").replace(/```/g, "").trim();
              const parsed = JSON.parse(rawText);
              candidate = {
                factText: parsed.factText,
                category: parsed.category || randomTopic.split(" ")[0],
                keywords: Array.isArray(parsed.keywords) ? parsed.keywords : this.extractKeywords(parsed.factText)
              };
              if (candidate && candidate.factText) break;
            }
          } catch (mErr) {
            console.warn(`Model ${modelName} call failed:`, mErr);
          }
        }
      } catch (err) {
        console.warn("Gemini direct call fallback to local generator:", err);
      }
    }

    if (!candidate) {
      const sampleTopics = [
        { factText: "🌋 The deepest known underwater volcano eruption happened nearly 4,000 feet below the Pacific Ocean at West Mata! 🌊 #funfact", category: "Volcanology", keywords: ["volcano", "underwater", "pacific", "eruption"] },
        { factText: "🧬 Tardigrades can survive the vacuum of outer space by drying into a glass-like protective state called a tun! 🚀 #funfact", category: "Biology", keywords: ["tardigrades", "space", "vacuum", "tun"] },
        { factText: "🏛️ Ancient Roman concrete actually gets stronger over centuries when exposed to seawater thanks to volcanic ash crystals! 🌊 #funfact", category: "History", keywords: ["roman", "concrete", "seawater", "volcanic"] }
      ];
      candidate = sampleTopics[Math.floor(Math.random() * sampleTopics.length)];
    }

    const dupCheck = this.checkDuplicate(candidate.factText);

    document.getElementById("genCat").textContent = candidate.category || "General";
    document.getElementById("genFactText").textContent = `"${candidate.factText}"`;
    document.getElementById("genKeywords").innerHTML = (candidate.keywords || [])
      .map(k => `<span class="tag">#${this.escapeHtml(k)}</span>`)
      .join("");
    document.getElementById("genExplanation").textContent = dupCheck.isDuplicate
      ? `⚠️ Flagged by duplicate engine (${dupCheck.details})`
      : `✅ Uniqueness score verified (Highest match: ${Math.round(dupCheck.score * 100)}%)`;

    const badge = document.getElementById("genUniquenessBadge");
    if (dupCheck.isDuplicate) {
      badge.className = "badge badge-status-dup";
      badge.textContent = "Duplicate Detected";
    } else {
      badge.className = "badge badge-status";
      badge.textContent = "Verified Unique";
    }

    document.getElementById("genSaveBtn").onclick = async () => {
      await this.addFact({
        factText: candidate.factText,
        category: candidate.category,
        keywords: candidate.keywords,
        similarityScore: dupCheck.score,
        status: dupCheck.isDuplicate ? "Duplicate (Flagged)" : "Posted",
        source: "Gemini Sandbox"
      });
      card.style.display = "none";
    };

    document.getElementById("genCopyBtn").onclick = () => {
      this.copyFactForGoogleTasks(candidate.factText);
    };
  }

  // ==========================================================================
  // Dark-Mode Modal System (Replaces alert / confirm / prompt)
  // ==========================================================================

  setupModalListeners() {
    const backdrop = document.getElementById("appModalBackdrop");
    const closeBtn = document.getElementById("appModalCloseBtn");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => this.closeModal());
    }
    if (backdrop) {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) this.closeModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && backdrop && !backdrop.classList.contains("hidden")) {
        this.closeModal();
      }
    });
  }

  openModal({ title, bodyEl, footerButtons = [] }) {
    const backdrop = document.getElementById("appModalBackdrop");
    const titleEl = document.getElementById("appModalTitle");
    const bodyContainer = document.getElementById("appModalBody");
    const footerContainer = document.getElementById("appModalFooter");
    if (!backdrop || !titleEl || !bodyContainer || !footerContainer) return;

    titleEl.textContent = title;
    bodyContainer.innerHTML = "";
    if (typeof bodyEl === "string") {
      const p = document.createElement("p");
      p.textContent = bodyEl;
      bodyContainer.appendChild(p);
    } else if (bodyEl instanceof Node) {
      bodyContainer.appendChild(bodyEl);
    }

    footerContainer.innerHTML = "";
    footerButtons.forEach(cfg => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `btn btn-sm ${cfg.className || "btn-secondary"}`;
      btn.textContent = cfg.label;
      btn.addEventListener("click", () => {
        if (cfg.onClick) cfg.onClick(btn);
      });
      footerContainer.appendChild(btn);
    });

    backdrop.classList.remove("hidden");
  }

  closeModal() {
    const backdrop = document.getElementById("appModalBackdrop");
    if (backdrop) backdrop.classList.add("hidden");
  }

  openConfirmModal({ title, message, confirmText = "Confirm", confirmVariant = "btn-primary", onConfirm }) {
    this.openModal({
      title,
      bodyEl: message,
      footerButtons: [
        { label: "Cancel", className: "btn-secondary", onClick: () => this.closeModal() },
        {
          label: confirmText,
          className: confirmVariant,
          onClick: () => {
            this.closeModal();
            if (onConfirm) onConfirm();
          }
        }
      ]
    });
  }

  openManualFactModal() {
    const wrapper = document.createElement("div");

    const textGroup = document.createElement("div");
    textGroup.className = "form-group";
    const textLabel = document.createElement("label");
    textLabel.className = "form-label";
    textLabel.htmlFor = "manualFactTextInput";
    textLabel.textContent = "Fun Fact Text";
    const textArea = document.createElement("textarea");
    textArea.id = "manualFactTextInput";
    textArea.className = "form-textarea";
    textArea.placeholder = "Enter a novel fun fact (under 180 chars, ends with #funfact)...";
    textGroup.appendChild(textLabel);
    textGroup.appendChild(textArea);

    const previewBox = document.createElement("div");
    previewBox.className = "dup-preview-box";
    previewBox.textContent = "Live duplicate scan ready — start typing to check archive uniqueness.";
    textGroup.appendChild(previewBox);

    const catGroup = document.createElement("div");
    catGroup.className = "form-group";
    const catLabel = document.createElement("label");
    catLabel.className = "form-label";
    catLabel.htmlFor = "manualFactCategoryInput";
    catLabel.textContent = "Category";
    const catInput = document.createElement("input");
    catInput.id = "manualFactCategoryInput";
    catInput.className = "form-input";
    catInput.setAttribute("list", "liveCategoryDatalist");
    catInput.placeholder = "e.g., Science, History, Space, Animals...";
    catInput.value = "General";

    const dataList = document.createElement("datalist");
    dataList.id = "liveCategoryDatalist";
    this.getCategoryCounts().forEach(([cat]) => {
      const opt = document.createElement("option");
      opt.value = cat;
      dataList.appendChild(opt);
    });
    catGroup.appendChild(catLabel);
    catGroup.appendChild(catInput);
    catGroup.appendChild(dataList);

    wrapper.appendChild(textGroup);
    wrapper.appendChild(catGroup);

    let lastReport = null;
    textArea.addEventListener("input", () => {
      const val = textArea.value.trim();
      if (!val) {
        lastReport = null;
        previewBox.className = "dup-preview-box";
        previewBox.textContent = "Live duplicate scan ready — start typing to check archive uniqueness.";
        return;
      }
      lastReport = this.checkDuplicate(val);
      if (lastReport.isDuplicate) {
        previewBox.className = "dup-preview-box is-dup";
        previewBox.textContent = `⚠️ Potential duplicate (${Math.round(lastReport.score * 100)}%): ${lastReport.details}`;
      } else {
        previewBox.className = "dup-preview-box is-clean";
        previewBox.textContent = `✅ Unique candidate (${Math.round(lastReport.score * 100)}% highest match)`;
      }
    });

    const saveFactAction = async (forceOverride = false) => {
      const text = textArea.value.trim();
      const category = catInput.value.trim() || "General";
      if (!text) {
        this.showToast("Please enter fun fact text before saving.", "warning");
        return;
      }
      const dupCheck = lastReport || this.checkDuplicate(text);
      if (dupCheck.isDuplicate && !forceOverride) {
        this.openConfirmModal({
          title: "⚠️ Duplicate Fact Detected",
          message: `${dupCheck.details}. Save it to the Fact Vault anyway?`,
          confirmText: "Save Anyway",
          confirmVariant: "btn-danger",
          onConfirm: () => {
            this.addFact({
              factText: text,
              category,
              keywords: this.extractKeywords(text),
              similarityScore: dupCheck.score,
              status: "Duplicate (Flagged)",
              force: true,
              source: "Manual Entry"
            });
          }
        });
        return;
      }

      this.closeModal();
      await this.addFact({
        factText: text,
        category,
        keywords: this.extractKeywords(text),
        similarityScore: dupCheck.score,
        status: dupCheck.isDuplicate ? "Duplicate (Flagged)" : "Used",
        force: forceOverride,
        source: "Manual Entry"
      });
    };

    this.openModal({
      title: "➕ Add Manual Fun Fact",
      bodyEl: wrapper,
      footerButtons: [
        { label: "Cancel", className: "btn-secondary", onClick: () => this.closeModal() },
        { label: "💾 Save Fact", className: "btn-primary", onClick: () => saveFactAction(false) }
      ]
    });

    window.setTimeout(() => textArea.focus(), 50);
  }

  async addFact(factObj) {
    const newFact = {
      id: `FACT-${Date.now()}`,
      date: new Date().toISOString(),
      factText: factObj.factText,
      category: factObj.category || "General",
      keywords: factObj.keywords || this.extractKeywords(factObj.factText),
      similarityScore: factObj.similarityScore || 0,
      status: factObj.status || "Used",
      keepNoteId: `TASK-${Date.now()}`,
      source: factObj.source || "Manual Entry"
    };

    this.facts.push(newFact);
    this.saveFacts();
    this.renderCategoryFilters();
    this.renderDashboard();
    this.renderFactLog();

    // If signed in as Admin with an Apps Script URL, also persist to Google Sheet & Google Tasks
    if (this.isAdmin && this.settings.scriptUrl && (this.adminIdToken || this.adminSecret)) {
      try {
        const res = await this.postToAppsScript({
          action: "addFact",
          factText: newFact.factText,
          category: newFact.category,
          keywords: newFact.keywords,
          status: newFact.status,
          force: Boolean(factObj.force),
          source: newFact.source
        });
        if (res && res.success) {
          this.showToast("Fact saved to Fact Vault & synced to Google Tasks!", "success");
          return;
        }
      } catch (err) {
        console.warn("Cloud addFact sync notice:", err);
      }
    }

    this.showToast("Fact saved to local Fact Vault!", "success");
  }

  // ==========================================================================
  // Admin Authentication & Verified Google Identity Services Manager
  // ==========================================================================

  checkAdminSession() {
    const saved = sessionStorage.getItem("factvault_admin_session");
    if (saved) {
      try {
        const session = JSON.parse(saved);
        const hasCredential = Boolean(
          (session.idToken && typeof session.idToken === "string") ||
          (session.adminSecret && typeof session.adminSecret === "string")
        );
        const notExpired = Number(session.expiresAt) > Date.now();
        if (
          session &&
          session.verified === true &&
          session.email &&
          this.isAuthorizedAdminEmail(session.email) &&
          hasCredential &&
          notExpired
        ) {
          this.adminIdToken = session.idToken || null;
          this.adminSecret = session.adminSecret || null;
          this.applyAdminState(session, false);
          return;
        }
      } catch (e) {
        console.warn("Could not parse saved admin session:", e);
      }
    }
    this.clearAdminSession(false);
  }

  isAuthorizedAdminEmail(email) {
    if (!email || typeof email !== "string") return false;
    const cleanEmail = email.trim().toLowerCase();
    // STRICT allowlist ONLY — never trust mutable localStorage values!
    return this.allowedAdminEmails.some(a => a.toLowerCase() === cleanEmail);
  }

  applyAdminState(userData, showToast = true) {
    if (!userData || userData.verified !== true || !this.isAuthorizedAdminEmail(userData.email)) {
      this.clearAdminSession(false);
      return;
    }

    this.isAdmin = true;
    this.adminUser = {
      email: userData.email,
      name: userData.name || "Brian Cox",
      picture: this.isSafeHttpsUrl(userData.picture) ? userData.picture : null,
      verified: true,
      authMethod: userData.authMethod || "google_gis",
      authTime: userData.authTime || Date.now(),
      expiresAt: userData.expiresAt || (Date.now() + 3600 * 1000)
    };
    this.adminIdToken = userData.idToken || this.adminIdToken || null;
    this.adminSecret = userData.adminSecret || this.adminSecret || null;

    // Show settings tab button
    const settingsBtn = document.getElementById("adminSettingsTabBtn");
    if (settingsBtn) {
      settingsBtn.classList.remove("hidden");
      settingsBtn.style.display = "inline-flex";
    }

    // Unhide settings section container (remains inactive until clicked)
    const settingsSec = document.getElementById("settings");
    if (settingsSec) {
      settingsSec.classList.remove("hidden");
    }

    // Toggle header controls
    const loginBtn = document.getElementById("adminLoginBtn");
    if (loginBtn) {
      loginBtn.classList.add("hidden");
      loginBtn.style.display = "none";
    }

    const profilePill = document.getElementById("adminProfilePill");
    if (profilePill) {
      profilePill.classList.remove("hidden");
      profilePill.style.display = "inline-flex";
    }

    const adminNameEl = document.getElementById("adminName");
    if (adminNameEl) {
      adminNameEl.textContent = this.adminUser.name;
    }

    const avatarImg = document.getElementById("adminAvatarImg");
    const avatarInit = document.getElementById("adminAvatarInit");
    if (this.adminUser.picture && avatarImg) {
      avatarImg.src = this.adminUser.picture;
      avatarImg.classList.remove("hidden");
      avatarImg.style.display = "block";
      if (avatarInit) {
        avatarInit.classList.add("hidden");
        avatarInit.style.display = "none";
      }
    } else {
      if (avatarImg) {
        avatarImg.removeAttribute("src");
        avatarImg.classList.add("hidden");
        avatarImg.style.display = "none";
      }
      if (avatarInit) {
        avatarInit.textContent = (this.adminUser.name || "B").charAt(0).toUpperCase();
        avatarInit.classList.remove("hidden");
        avatarInit.style.display = "flex";
      }
    }

    // Persist ONLY to sessionStorage (never localStorage)
    sessionStorage.setItem("factvault_admin_session", JSON.stringify({
      ...this.adminUser,
      idToken: this.adminIdToken,
      adminSecret: this.adminSecret
    }));

    if (showToast) {
      this.showToast(`Welcome back, ${this.adminUser.name}! Verified admin settings unlocked.`, "success");
    }
  }

  clearAdminSession(showToast = true) {
    const settingsSec = document.getElementById("settings");
    const activeTab = document.querySelector(".tab-btn.active");
    if ((activeTab && activeTab.dataset.tab === "settings") || (settingsSec && settingsSec.classList.contains("active"))) {
      const dashBtn = document.querySelector('.tab-btn[data-tab="dashboard"]');
      if (dashBtn) dashBtn.click();
    }

    this.isAdmin = false;
    this.adminUser = null;
    this.adminIdToken = null;
    this.adminSecret = null;
    sessionStorage.removeItem("factvault_admin_session");

    if (window.google && window.google.accounts && window.google.accounts.id) {
      try {
        window.google.accounts.id.disableAutoSelect();
      } catch (_) {}
    }

    const settingsBtn = document.getElementById("adminSettingsTabBtn");
    if (settingsBtn) {
      settingsBtn.classList.add("hidden");
      settingsBtn.style.display = "none";
      settingsBtn.classList.remove("active");
    }

    if (settingsSec) {
      settingsSec.classList.add("hidden");
      settingsSec.style.display = "none";
      settingsSec.classList.remove("active");
    }

    const loginBtn = document.getElementById("adminLoginBtn");
    if (loginBtn) {
      loginBtn.classList.remove("hidden");
      loginBtn.style.display = "inline-flex";
    }

    const profilePill = document.getElementById("adminProfilePill");
    if (profilePill) {
      profilePill.classList.add("hidden");
      profilePill.style.display = "none";
    }

    if (showToast) {
      this.showToast("Admin signed out. Settings locked.", "danger");
    }
  }

  // Opens real Google Identity Services / Server-Verified Admin Auth modal (ZERO bypass!)
  signInWithGoogle() {
    const wrapper = document.createElement("div");

    const intro = document.createElement("p");
    intro.style.marginBottom = "12px";
    intro.textContent = "Sign in with your verified Google administrator account to unlock Settings & Cloud Automation.";
    wrapper.appendChild(intro);

    const gisMount = document.createElement("div");
    gisMount.id = "gisButtonMount";
    gisMount.className = "gis-mount";
    wrapper.appendChild(gisMount);

    const clientId = (this.settings.googleClientId || "").trim();
    if (clientId && window.google && window.google.accounts && window.google.accounts.id) {
      try {
        window.google.accounts.id.initialize({
          client_id: clientId,
          callback: (res) => this.handleGoogleCredentialResponse(res)
        });
        window.google.accounts.id.renderButton(gisMount, {
          theme: "filled_black",
          size: "large",
          shape: "pill",
          text: "signin_with",
          width: 280
        });
      } catch (e) {
        const msg = document.createElement("p");
        msg.textContent = "Could not render Google Sign-In button. Verify your OAuth Client ID below.";
        gisMount.appendChild(msg);
      }
    } else {
      const setupGroup = document.createElement("div");
      setupGroup.className = "form-group";
      const lbl = document.createElement("label");
      lbl.className = "form-label";
      lbl.htmlFor = "modalGoogleClientIdInput";
      lbl.textContent = "Google OAuth 2.0 Web Client ID";
      const inp = document.createElement("input");
      inp.id = "modalGoogleClientIdInput";
      inp.className = "form-input";
      inp.placeholder = "xxxx.apps.googleusercontent.com";
      inp.value = clientId;
      const hint = document.createElement("small");
      hint.style.color = "var(--text-muted)";
      hint.style.fontSize = "0.78rem";
      hint.textContent = "Configure your Google Cloud Web OAuth Client ID to launch verified Google Sign-In.";

      const loadGisBtn = document.createElement("button");
      loadGisBtn.type = "button";
      loadGisBtn.className = "btn btn-primary btn-sm";
      loadGisBtn.style.marginTop = "10px";
      loadGisBtn.textContent = "Load Google Sign-In Button";
      loadGisBtn.addEventListener("click", () => {
        const entered = inp.value.trim();
        if (!entered || !entered.endsWith(".apps.googleusercontent.com")) {
          this.showToast("Enter a valid Google OAuth Client ID (.apps.googleusercontent.com).", "warning");
          return;
        }
        this.settings.googleClientId = entered;
        localStorage.setItem("factvault_settings", JSON.stringify(this.settings));
        localStorage.setItem("factvault_google_client_id", entered);
        this.initGoogleIdentityServices();
        this.closeModal();
        this.signInWithGoogle();
      });

      setupGroup.appendChild(lbl);
      setupGroup.appendChild(inp);
      setupGroup.appendChild(hint);
      setupGroup.appendChild(document.createElement("br"));
      setupGroup.appendChild(loadGisBtn);
      wrapper.appendChild(setupGroup);
    }

    // Secondary fail-closed fallback: Apps Script ADMIN_API_SECRET verified live by backend
    const divider = document.createElement("div");
    divider.className = "modal-divider";
    divider.textContent = "Or verify with Apps Script Admin Secret";
    wrapper.appendChild(divider);

    const secretGroup = document.createElement("div");
    secretGroup.className = "form-group";
    const secretLabel = document.createElement("label");
    secretLabel.className = "form-label";
    secretLabel.htmlFor = "modalAdminSecretInput";
    secretLabel.textContent = "Backend ADMIN_API_SECRET";
    const secretInput = document.createElement("input");
    secretInput.id = "modalAdminSecretInput";
    secretInput.type = "password";
    secretInput.className = "form-input";
    secretInput.placeholder = "Enter server ADMIN_API_SECRET...";
    secretInput.autocomplete = "off";
    secretGroup.appendChild(secretLabel);
    secretGroup.appendChild(secretInput);
    wrapper.appendChild(secretGroup);

    const verifySecretAction = async (btn) => {
      const secretVal = secretInput.value.trim();
      if (!secretVal) {
        this.showToast("Enter your ADMIN_API_SECRET to verify.", "warning");
        return;
      }
      if (btn) btn.disabled = true;
      await this.verifyAdminWithSecret(secretVal);
      if (btn) btn.disabled = false;
    };

    secretInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") verifySecretAction();
    });

    this.openModal({
      title: "🔐 Verified Admin Sign-In",
      bodyEl: wrapper,
      footerButtons: [
        { label: "Cancel", className: "btn-secondary", onClick: () => this.closeModal() },
        { label: "Verify Secret", className: "btn-primary", onClick: (btn) => verifySecretAction(btn) }
      ]
    });
  }

  async verifyAdminWithSecret(secret) {
    if (!this.settings.scriptUrl) {
      this.showToast("Apps Script URL is not configured.", "danger");
      return false;
    }
    try {
      const res = await this.postToAppsScript({
        action: "verifyAdmin",
        adminSecret: secret
      });
      if (res && res.success && res.verified === true && this.isAuthorizedAdminEmail(res.email)) {
        this.closeModal();
        this.applyAdminState({
          email: res.email,
          name: "Brian Cox",
          picture: null,
          verified: true,
          authMethod: "admin_secret",
          adminSecret: secret,
          authTime: Date.now(),
          expiresAt: Date.now() + 2 * 60 * 60 * 1000
        }, true);
        return true;
      }
      this.showToast(`Access denied: ${(res && res.error) || "Invalid admin secret."}`, "danger");
      return false;
    } catch (err) {
      this.showToast("Could not verify admin secret against backend (fail-closed).", "danger");
      return false;
    }
  }

  decodeJwtPayload(token) {
    if (typeof token !== "string") return null;
    const parts = token.split(".");
    if (parts.length !== 3 || !parts[0] || !parts[1] || !parts[2]) return null;
    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
    const jsonPayload = decodeURIComponent(
      atob(padded)
        .split("")
        .map(c => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(jsonPayload);
  }

  async handleGoogleCredentialResponse(response) {
    if (!response || !response.credential || typeof response.credential !== "string") {
      this.showToast("No credential received from Google.", "danger");
      return;
    }

    try {
      const token = response.credential.trim();
      const payload = this.decodeJwtPayload(token);
      if (!payload || typeof payload !== "object") {
        this.showToast("Invalid Google ID token format.", "danger");
        return;
      }

      // 1. Pre-check required claims strictly before network verification
      const email = String(payload.email || "").trim().toLowerCase();
      const emailVerified = payload.email_verified === true;
      const expMs = Number(payload.exp || 0) * 1000;
      const validIssuer = payload.iss === "https://accounts.google.com" || payload.iss === "accounts.google.com";
      const expectedAud = (this.settings.googleClientId || "").trim();
      const audMatches = !expectedAud || payload.aud === expectedAud;

      if (!emailVerified) {
        this.showToast("Access denied: Google account email is not verified.", "danger");
        return;
      }
      if (!this.isAuthorizedAdminEmail(email)) {
        this.showToast(`Access denied: "${email || "unknown"}" is not an authorized administrator.`, "danger");
        return;
      }
      if (!validIssuer || !audMatches || expMs <= Date.now()) {
        this.showToast("Access denied: Google credential is expired or has invalid issuer/audience.", "danger");
        return;
      }

      // 2. Cryptographic signature & claim verification via Google's tokeninfo endpoint (fail-closed)
      const verifyRes = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(token)}`);
      if (!verifyRes.ok) {
        this.showToast("Google token verification rejected by Google Auth servers.", "danger");
        return;
      }
      const verifiedInfo = await verifyRes.json();
      const verifiedEmail = String(verifiedInfo.email || "").trim().toLowerCase();
      const verifiedFlag = verifiedInfo.email_verified === true || String(verifiedInfo.email_verified).toLowerCase() === "true";
      const verifiedExpMs = Number(verifiedInfo.exp || 0) * 1000;
      const verifiedAudOk = !expectedAud || String(verifiedInfo.aud || "").trim() === expectedAud;

      if (!verifiedFlag || !this.isAuthorizedAdminEmail(verifiedEmail) || verifiedExpMs <= Date.now() || !verifiedAudOk) {
        this.showToast("Access denied: verified token claims failed administrator policy.", "danger");
        return;
      }

      this.closeModal();
      this.applyAdminState({
        email: verifiedEmail,
        name: verifiedInfo.name || payload.name || payload.given_name || "Brian Cox",
        picture: verifiedInfo.picture || payload.picture || null,
        verified: true,
        authMethod: "google_gis",
        idToken: token,
        authTime: Date.now(),
        expiresAt: verifiedExpMs
      }, true);

    } catch (err) {
      console.error("Google Auth Verification Error:", err);
      this.showToast("Failed to verify Google credential (fail-closed).", "danger");
    }
  }

  initGoogleIdentityServices() {
    window.handleGoogleCredentialResponse = (response) => {
      this.handleGoogleCredentialResponse(response);
    };

    const clientId = (this.settings.googleClientId || "").trim();
    if (clientId && window.google && window.google.accounts && window.google.accounts.id) {
      try {
        window.google.accounts.id.initialize({
          client_id: clientId,
          callback: (res) => this.handleGoogleCredentialResponse(res)
        });
      } catch (e) {
        console.warn("GIS initialization notice:", e);
      }
    }
  }

  setupAdminEventListeners() {
    const loginBtn = document.getElementById("adminLoginBtn");
    if (loginBtn) {
      loginBtn.addEventListener("click", () => this.signInWithGoogle());
    }

    const logoutBtn = document.getElementById("adminLogoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => this.clearAdminSession(true));
    }
  }

  // ==========================================================================
  // XSS-Safe Toast Notifications (textContent only — zero innerHTML)
  // ==========================================================================

  showToast(message, type = "info") {
    const container = document.getElementById("toastContainer");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;

    let icon = "ℹ️";
    if (type === "success") icon = "✅";
    if (type === "danger") icon = "🔒";
    if (type === "warning") icon = "⚠️";

    const iconSpan = document.createElement("span");
    iconSpan.textContent = icon;
    const msgSpan = document.createElement("span");
    msgSpan.textContent = String(message || "");

    toast.appendChild(iconSpan);
    toast.appendChild(msgSpan);
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(12px) scale(0.95)";
      setTimeout(() => {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 250);
    }, 3600);
  }

  switchTab(tabId) {
    if (tabId === "settings" && !this.isAdmin) {
      this.showToast("Admin access required. Please sign in with Google.", "danger");
      return;
    }
    const btn = document.querySelector(`.tab-btn[data-tab="${tabId}"]`);
    if (btn) {
      btn.click();
    }
  }
}

// Initialize App on DOM Content Loaded
document.addEventListener("DOMContentLoaded", () => {
  window.app = new FactVaultApp();
});
