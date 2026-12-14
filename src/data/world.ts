import type { ImgKey } from "./images";
import type { Sym, Status } from "./characters";

/* ───────────── PLACES ───────────── */
export interface Place {
  id: string; name: string; dev: string; kind: string; img: ImgKey; pos: string; mx: number; my: number;
  story: string; chars: string[];
  hotspots: { x: number; y: number; label: string; text: string }[];
  layers: { epic: string; archaeology: string; modern: string };
}

export const PLACES: Place[] = [
  { id: "hastinapura", name: "Hastinapura", dev: "हस्तिनापुर", kind: "Capital city", img: "hastinapura", pos: "50% 50%", mx: 480, my: 270,
    story: "The Kuru capital on the Ganga, where the cousins grew up, the dice were thrown and the war was decided. In the text it is a city of broad roads, assembly halls and elephant stables.",
    chars: ["bhishma", "dhritarashtra", "duryodhana", "yudhishthira", "vidura"],
    hotspots: [{ x: 22, y: 55, label: "Torana gate", text: "Ceremonial gateways marked the thresholds of ancient cities; the text speaks of gates guarded by watchers." }, { x: 52, y: 40, label: "Sabha (assembly hall)", text: "The royal assembly where counsel, trials and, notoriously, the dice game took place." }, { x: 78, y: 70, label: "Ganga landing", text: "River traffic carried trade, armies and funeral processions." }],
    layers: { epic: "A capital of the Kurus with palaces, courts, stables and teachers' schools.", archaeology: "Excavations at Hastinapur (Meerut district) revealed Painted Grey Ware (c. 1200-600 BCE) and evidence of a flood layer; whether it is the epic's city is debated.", modern: "A small town and wildlife area in Uttar Pradesh, with Jain and Hindu pilgrimage sites." } },
  { id: "indraprastha", name: "Indraprastha", dev: "इन्द्रप्रस्थ", kind: "Capital city", img: "court", pos: "50% 60%", mx: 455, my: 292,
    story: "Built by the Pandavas on the cleared forest of Khandavaprastha, with the architect Maya's Maya Sabha, a hall famous for its illusions.",
    chars: ["yudhishthira", "maya", "krishna", "draupadi"],
    hotspots: [{ x: 30, y: 50, label: "Maya Sabha", text: "The hall where Duryodhana mistook floors for pools." }, { x: 70, y: 45, label: "Rajasuya ground", text: "The sacrificial enclosure where Yudhishthira was crowned." }],
    layers: { epic: "A city of illusion and wealth carved from a burnt forest.", archaeology: "Excavations at Purana Qila in Delhi found Painted Grey Ware layers; identification with Indraprastha is a tradition, not proven.", modern: "Delhi's Purana Qila and the Old Fort area." } },
  { id: "dwarka", name: "Dwarka", dev: "द्वारका", kind: "Coastal city", img: "dwarka", pos: "50% 50%", mx: 240, my: 480,
    story: "Krishna's island capital, planned and fortified. It sinks into the sea after the Yadava fratricide.",
    chars: ["krishna", "balarama", "subhadra", "samba"],
    hotspots: [{ x: 35, y: 55, label: "Harbour", text: "The text imagines Dwarka as a city of ships and commerce." }, { x: 62, y: 38, label: "Sudharma hall", text: "The Yadava assembly hall described in the epic." }],
    layers: { epic: "A golden city that the sea takes back after thirty-six years.", archaeology: "Marine archaeology off Gujarat's coast found submerged stone structures; ages and interpretations are disputed.", modern: "Dwarka town, one of the four Char Dham pilgrimage sites." } },
  { id: "kampilya", name: "Kampilya", dev: "काम्पिल्य", kind: "Capital city", img: "hastinapura", pos: "20% 60%", mx: 525, my: 305,
    story: "Drupada's capital in Panchala, where Draupadi's swayamvara was held and Arjuna hit the revolving target.",
    chars: ["drupada", "draupadi", "arjuna", "dhrishtadyumna"],
    hotspots: [{ x: 40, y: 50, label: "Swayamvara hall", text: "A pavilion where princes competed for the bride." }],
    layers: { epic: "A prosperous Ganga-plain capital.", archaeology: "Kampil (Farrukhabad district) has an archaeological mound with Painted Grey Ware.", modern: "A village in Uttar Pradesh." } },
  { id: "virata", name: "Virata Nagara", dev: "विराटनगर", kind: "Capital city", img: "life", pos: "50% 40%", mx: 390, my: 360,
    story: "The Matsya capital where the Pandavas hid their thirteenth year in disguise.",
    chars: ["virata", "kichaka", "uttara", "yudhishthira"],
    hotspots: [{ x: 45, y: 45, label: "Dance hall", text: "Where Brihannala taught Uttara and Bhima waited for Kichaka." }, { x: 80, y: 60, label: "Cattle pens", text: "The cattle raid of the Kauravas began here." }],
    layers: { epic: "A prosperous city with stables, kitchens and cattle.", archaeology: "Bairat (Rajasthan) has Mauryan-era remains and a hill with earlier occupation.", modern: "Bairat, Jaipur district." } },
  { id: "kurukshetra", name: "Kurukshetra", dev: "कुरुक्षेत्र", kind: "Battlefield", img: "war", pos: "50% 50%", mx: 440, my: 235,
    story: "The 'field of the Kurus' became the dharmakshetra, the field of dharma, where eighteen akshauhinis fought for eighteen days.",
    chars: ["krishna", "arjuna", "bhishma", "karna", "drona"],
    hotspots: [{ x: 28, y: 50, label: "Pandava lines", text: "The text places the Pandavas to the west facing east." }, { x: 70, y: 48, label: "Kaurava lines", text: "The Kaurava host spread in formation." }, { x: 50, y: 25, label: "Banners", text: "Each warrior had a distinctive banner: Arjuna's monkey, Bhishma's palmyra, Duryodhana's elephant." }],
    layers: { epic: "A sacred field where the epic's great war was fought.", archaeology: "Painted Grey Ware sites in Haryana, including Bhagwanpur and Rakhigarhi, show Iron Age settlement; no battle is archaeologically proven.", modern: "Kurukshetra city, Brahma Sarovar and Jyotisar, the traditional Gita site." } },
  { id: "lakshagriha", name: "Varanavata (Lakshagriha)", dev: "वारणावत", kind: "Town", img: "hastinapura", pos: "80% 40%", mx: 500, my: 245,
    story: "The town where Duryodhana's agents built a house of lac to burn the Pandavas. Vidura sent a warning, and they escaped through a tunnel.",
    chars: ["vidura", "kunti", "bhima", "duryodhana"],
    hotspots: [{ x: 50, y: 60, label: "The lac house", text: "A palace built of flammable lac and resin." }],
    layers: { epic: "A trap disguised as a gift.", archaeology: "Barnawa (Baghpat) is traditionally identified; excavations have found Painted Grey Ware layers.", modern: "Barnava, Uttar Pradesh." } },
  { id: "khandava", name: "Khandava Forest", dev: "खाण्डव", kind: "Forest", img: "forest", pos: "30% 50%", mx: 470, my: 305,
    story: "A forest burned by Agni with Krishna and Arjuna's help, and cleared to make Indraprastha.",
    chars: ["arjuna", "krishna", "maya"],
    hotspots: [{ x: 45, y: 55, label: "The burning", text: "The text describes birds, beasts and nagas fleeing." }],
    layers: { epic: "A wilderness remade as a capital.", archaeology: "The Yamuna plains show shifts from forest to settlement in the first millennium BCE.", modern: "Delhi region." } },
  { id: "kamyaka", name: "Kamyaka and Dwaita Forests", dev: "काम्यक वन", kind: "Forest", img: "forest", pos: "60% 50%", mx: 380, my: 270,
    story: "The Pandavas lived here for much of their exile, with Draupadi, listening to sages and entertaining Krishna.",
    chars: ["yudhishthira", "draupadi", "markandeya", "bhima"],
    hotspots: [{ x: 35, y: 60, label: "The lake", text: "Traditionally near the Sarasvati; site of the yaksha episode." }, { x: 70, y: 50, label: "Hermitage", text: "Sages came to hold discussions." }],
    layers: { epic: "A school in the wilderness.", archaeology: "Sarasvati-valley sites show a river system that dried over centuries.", modern: "Parts of Haryana and Rajasthan." } },
  { id: "gandhara", name: "Gandhara", dev: "गान्धार", kind: "Kingdom", img: "armory", pos: "50% 50%", mx: 150, my: 170,
    story: "Homeland of Gandhari and Shakuni, a north-western kingdom known for its horses and dice.",
    chars: ["gandhari", "shakuni"],
    hotspots: [{ x: 50, y: 50, label: "Horse market", text: "Gandharan horses were prized." }],
    layers: { epic: "A far kingdom whose princess marries the blind king.", archaeology: "Taxila and Peshawar valley sites show later Gandharan culture.", modern: "Pakistan and Afghanistan." } },
  { id: "magadha", name: "Magadha (Rajagriha)", dev: "मगध", kind: "Kingdom", img: "hastinapura", pos: "10% 50%", mx: 740, my: 330,
    story: "Jarasandha's empire, with its mountain-ringed capital Girivraja. Bhima killed him in single combat.",
    chars: ["jarasandha", "bhima", "krishna"],
    hotspots: [{ x: 50, y: 50, label: "Five hills", text: "Rajagriha is encircled by five hills." }],
    layers: { epic: "The strongest eastern empire of the epic.", archaeology: "Rajgir has cyclopean walls and early Iron Age remains.", modern: "Rajgir, Bihar." } },
  { id: "anga", name: "Anga (Champa)", dev: "अङ्ग", kind: "Kingdom", img: "life", pos: "70% 50%", mx: 810, my: 340,
    story: "The kingdom given to Karna by Duryodhana, on the lower Ganga.",
    chars: ["karna", "duryodhana"],
    hotspots: [{ x: 50, y: 60, label: "The coronation", text: "Karna crowned on the tournament ground." }],
    layers: { epic: "A gift that became a lifelong bond.", archaeology: "Champa (Bhagalpur) has early historic remains.", modern: "Bhagalpur, Bihar." } },
  { id: "himalaya", name: "Himalayan Hermitage", dev: "हिमालय", kind: "Mountain", img: "forest", pos: "70% 50%", mx: 470, my: 130,
    story: "Where Arjuna won the Pashupata, where Dhritarashtra died, and where the Pandavas ended their walk.",
    chars: ["arjuna", "yudhishthira", "sanjaya"],
    hotspots: [{ x: 50, y: 40, label: "Mount Meru", text: "The cosmic mountain of the final journey." }],
    layers: { epic: "The threshold between the human world and heaven.", archaeology: "Not applicable; sacred geography.", modern: "Uttarakhand and Himachal Pradesh." } },
  { id: "naimisha", name: "Naimisha Forest", dev: "नैमिषारण्य", kind: "Forest", img: "forest", pos: "40% 50%", mx: 570, my: 300,
    story: "The forest where Sauti told the epic to the assembled sages.",
    chars: ["vyasa"],
    hotspots: [{ x: 50, y: 50, label: "The sages' sacrifice", text: "A twelve-year sacrifice, the setting for the epic's telling." }],
    layers: { epic: "The frame of the epic.", archaeology: "Nimsar (Sitapur) is the traditional site.", modern: "Nimsar, Uttar Pradesh." } },
  { id: "gangaghat", name: "A Ganga Ghat", dev: "गङ्गा घाट", kind: "River landing", img: "life", pos: "80% 60%", mx: 600, my: 340,
    story: "River landings where bathers, boatmen and mourners gathered. Bhishma's final rites were held at the Ganga.",
    chars: ["ganga", "bhishma", "shantanu"],
    hotspots: [{ x: 40, y: 70, label: "Boats", text: "Plank-built riverboats carried people and goods." }],
    layers: { epic: "A place of beginnings and endings.", archaeology: "River ghats evolved through the historic period.", modern: "The Ganga's ghats from Haridwar to Varanasi." } },
  { id: "sarasvati", name: "Sarasvati Riverbank", dev: "सरस्वती", kind: "River", img: "forest", pos: "20% 60%", mx: 340, my: 340,
    story: "Balarama's pilgrimage ran along the Sarasvati, which vanishes into the desert.",
    chars: ["balarama"],
    hotspots: [{ x: 50, y: 50, label: "Vinashana", text: "Where the river disappears into sand." }],
    layers: { epic: "A river that disappears into the earth.", archaeology: "The Ghaggar-Hakra paleochannel is linked by many scholars to the Sarasvati.", modern: "Seasonal streams in Haryana and Rajasthan." } },
];

/* ───────────── ARMORY ───────────── */
export interface Weapon {
  id: string; name: string; dev: string; type: string; origin: string; owner: string; power: string; rules: string; scenes: string; rating: number; sym: Sym; status: Status;
}
export const WEAPONS: Weapon[] = [
  { id: "gandiva", name: "Gandiva", dev: "गाण्डीव", type: "Bow", origin: "Made by Brahma; held by Soma and Varuna; given to Arjuna by Agni", owner: "arjuna", power: "Indestructible; arrows never exhaust with its quivers.", rules: "Only a great warrior could string it.", scenes: "Khandava burning; Virata cattle raid; the Gita.", rating: 9, sym: "bow", status: "Text" },
  { id: "sudarshana", name: "Sudarshana Chakra", dev: "सुदर्शन चक्र", type: "Discus", origin: "Vishnu's weapon, given to Krishna by Agni", owner: "krishna", power: "A spinning disc that returns to its wielder.", rules: "Krishna pledged not to use it in the war.", scenes: "Shishupala's death; the oath-breaking at Bhishma's duel.", rating: 10, sym: "chakra", status: "Text" },
  { id: "pashupata", name: "Pashupatastra", dev: "पाशुपतास्त्र", type: "Astra", origin: "Shiva", owner: "arjuna", power: "Can destroy the universe.", rules: "Never to be used on weaker foes.", scenes: "Vana Parva: given to Arjuna; never used in the war.", rating: 10, sym: "arrow", status: "Text" },
  { id: "brahmastra", name: "Brahmastra", dev: "ब्रह्मास्त्र", type: "Astra", origin: "Brahma", owner: "drona", power: "A weapon of overwhelming force.", rules: "Must be recalled; use against ordinary soldiers is forbidden.", scenes: "Many of the great warriors held it.", rating: 9, sym: "sun", status: "Text" },
  { id: "brahmashira", name: "Brahmashira", dev: "ब्रह्मशिरस्", type: "Astra", origin: "Brahma, via Drona", owner: "ashwatthama", power: "Four times stronger than the Brahmastra.", rules: "Only Arjuna could recall it.", scenes: "Sauptika Parva.", rating: 10, sym: "sun", status: "Text" },
  { id: "narayanastra", name: "Narayanastra", dev: "नारायणास्त्र", type: "Astra", origin: "Vishnu", owner: "ashwatthama", power: "Grows stronger against resistance.", rules: "Warriors must put down arms and bow before it.", scenes: "Day 15.", rating: 10, sym: "chakra", status: "Text" },
  { id: "vasavi", name: "Vasavi Shakti", dev: "वासवी शक्ति", type: "Spear", origin: "Indra, given to Karna for his armor", owner: "karna", power: "A single-use spear that never misses.", rules: "One use only.", scenes: "Used on Ghatotkacha on night of day 14.", rating: 9, sym: "arrow", status: "Text" },
  { id: "pinaka", name: "Pinaka", dev: "पिनाक", type: "Bow", origin: "Shiva's bow", owner: "indra", power: "Shiva's own bow.", rules: "Passed down to Janaka and Rama in the Ramayana.", scenes: "Referenced in the epic.", rating: 10, sym: "bow", status: "Text" },
  { id: "kaumodaki", name: "Kaumodaki", dev: "कौमोदकी", type: "Mace", origin: "Vishnu's mace", owner: "krishna", power: "Gift of Varuna; invincible.", rules: "Krishna's mace.", scenes: "Khandava.", rating: 8, sym: "gada", status: "Text" },
  { id: "panchajanya", name: "Panchajanya", dev: "पाञ्चजन्य", type: "Conch", origin: "Taken by Krishna from the demon Panchajana", owner: "krishna", power: "Its sound terrified enemy hearts.", rules: "Sounds to begin and end battles.", scenes: "Day 1.", rating: 6, sym: "conch", status: "Text" },
  { id: "devadatta", name: "Devadatta", dev: "देवदत्त", type: "Conch", origin: "Gift of Varuna", owner: "arjuna", power: "Arjuna's conch.", rules: "", scenes: "Gita; war begins.", rating: 6, sym: "conch", status: "Text" },
  { id: "paundra", name: "Paundra", dev: "पौण्ड्र", type: "Conch", origin: "", owner: "bhima", power: "Bhima's conch, a terrifying roar.", rules: "", scenes: "Gita 1:15.", rating: 5, sym: "conch", status: "Text" },
  { id: "anantavijaya", name: "Anantavijaya", dev: "अनन्तविजय", type: "Conch", origin: "", owner: "yudhishthira", power: "Yudhishthira's conch.", rules: "", scenes: "Gita 1:16.", rating: 5, sym: "conch", status: "Text" },
  { id: "sughosha", name: "Sughosha", dev: "सुघोष", type: "Conch", origin: "", owner: "nakula", power: "Nakula's conch.", rules: "", scenes: "Gita 1:16.", rating: 4, sym: "conch", status: "Text" },
  { id: "manipushpaka", name: "Manipushpaka", dev: "मणिपुष्पक", type: "Conch", origin: "", owner: "sahadeva", power: "Sahadeva's conch.", rules: "", scenes: "Gita 1:16.", rating: 4, sym: "conch", status: "Text" },
  { id: "kavacha", name: "Kavacha-Kundala", dev: "कवच कुण्डल", type: "Armor", origin: "Surya", owner: "karna", power: "Natural armor and earrings made him nearly invulnerable.", rules: "Given away at noon to Indra.", scenes: "Vana Parva.", rating: 9, sym: "sun", status: "Text" },
  { id: "bhimagada", name: "Bhima's Gada", dev: "भीम की गदा", type: "Mace", origin: "Forged for Bhima", owner: "bhima", power: "A heavy iron mace he wielded as lightly as a staff.", rules: "Fought by the rules of mace duel.", scenes: "Day 18.", rating: 8, sym: "gada", status: "Text" },
  { id: "twins-swords", name: "Swords of Nakula and Sahadeva", dev: "खड्ग", type: "Sword", origin: "Pandava swordsmanship", owner: "nakula", power: "Skilled sword work of the twins.", rules: "", scenes: "Day 18 (Sahadeva kills Shakuni).", rating: 6, sym: "arrow", status: "Text" },
  { id: "vijaya", name: "Vijaya", dev: "विजय", type: "Bow", origin: "Made by Vishvakarma, given by Parashurama to Karna", owner: "karna", power: "Rivals the Gandiva.", rules: "Parashurama's gift.", scenes: "Karna Parva.", rating: 9, sym: "bow", status: "Text" },
  { id: "parashu", name: "Parashu (Axe)", dev: "परशु", type: "Axe", origin: "Given to Parashurama by Shiva", owner: "parashurama", power: "Destroyed kshatriya kings twenty-one times.", rules: "", scenes: "Training of Bhishma, Karna.", rating: 9, sym: "staff", status: "Tradition" },
  { id: "vajra", name: "Vajra", dev: "वज्र", type: "Thunderbolt", origin: "Made of Dadhichi's bones", owner: "indra", power: "Indra's thunderbolt.", rules: "", scenes: "Khandava; Arjuna's training.", rating: 10, sym: "arrow", status: "Text" },
  { id: "akshaya", name: "Akshaya Patra", dev: "अक्षय पात्र", type: "Vessel", origin: "Surya, given to Yudhishthira", owner: "draupadi", power: "Food in unending supply until Draupadi has eaten.", rules: "One serving per day.", scenes: "Durvasa's visit.", rating: 5, sym: "flame", status: "Text" },
  { id: "sharnga", name: "Sharnga", dev: "शार्ङ्ग", type: "Bow", origin: "Vishnu's bow", owner: "krishna", power: "Krishna's bow.", rules: "Not used in the war.", scenes: "Khandava.", rating: 8, sym: "bow", status: "Text" },
];

/* ───────────── WAR ───────────── */
export interface WarDay {
  day: number; kaurava: string; pandava: string; kv: string | null; pv: string | null; img: ImgKey;
  events: string; deaths: string[]; turning: string;
}
export const WAR: WarDay[] = [
  { day: 1, kaurava: "Bhishma", pandava: "Dhrishtadyumna", kv: null, pv: "vajra", img: "gita", events: "After the Gita, the armies clash. Bhishma devastates the Pandava ranks. Uttara and Shweta, Virata's sons, fall.", deaths: ["Uttara (Virata's son)", "Shweta"], turning: "A grim first day for the Pandavas; Yudhishthira is shaken." },
  { day: 2, kaurava: "Bhishma", pandava: "Dhrishtadyumna", kv: null, pv: "krauncha", img: "war", events: "Dhrishtadyumna rallies the Pandavas. Drona and Dhrishtadyumna clash; Arjuna and Bhishma duel.", deaths: ["Many of Kalinga's soldiers"], turning: "The Pandavas hold." },
  { day: 3, kaurava: "Bhishma", pandava: "Dhrishtadyumna", kv: "garuda", pv: "ardhachandra", img: "war", events: "Bhishma wreaks havoc. Krishna leaps from the chariot with a wheel to attack him; Arjuna begs him to return.", deaths: [], turning: "Krishna nearly breaks his vow." },
  { day: 4, kaurava: "Bhishma", pandava: "Dhrishtadyumna", kv: null, pv: null, img: "war", events: "Bhima fights Bhishma's forces and kills many of Dhritarashtra's sons. Ghatotkacha attacks.", deaths: ["Several sons of Dhritarashtra"], turning: "Duryodhana weeps before Bhishma." },
  { day: 5, kaurava: "Bhishma", pandava: "Dhrishtadyumna", kv: "makara", pv: "shyena", img: "war", events: "Satyaki and Bhurishravas clash, many of Satyaki's sons die.", deaths: ["Ten sons of Satyaki"], turning: "Attrition mounts." },
  { day: 6, kaurava: "Bhishma", pandava: "Dhrishtadyumna", kv: "krauncha", pv: "makara", img: "war", events: "Bhima enters the Kaurava lines; Duryodhana swoons.", deaths: [], turning: "The Pandavas press." },
  { day: 7, kaurava: "Bhishma", pandava: "Dhrishtadyumna", kv: "mandala", pv: "vajra", img: "war", events: "A day of duels: Arjuna against Drona's contingent.", deaths: ["Several Kaurava chiefs"], turning: "Neither side gains." },
  { day: 8, kaurava: "Bhishma", pandava: "Dhrishtadyumna", kv: null, pv: null, img: "war", events: "Iravan, Arjuna's son, destroys many Kauravas and is killed by Alambusha.", deaths: ["Iravan", "Several sons of Dhritarashtra"], turning: "Arjuna mourns." },
  { day: 9, kaurava: "Bhishma", pandava: "Dhrishtadyumna", kv: null, pv: null, img: "arrows", events: "Bhishma wreaks havoc; Krishna again takes a wheel. That night the Pandavas ask Bhishma how he can be defeated.", deaths: [], turning: "Bhishma reveals Shikhandi as the key." },
  { day: 10, kaurava: "Bhishma", pandava: "Dhrishtadyumna", kv: null, pv: null, img: "arrows", events: "Shikhandi rides before Arjuna; Bhishma refuses to fight. Arjuna's arrows bring him down onto a bed of arrows.", deaths: ["Bhishma falls (does not die)"], turning: "The first great commander falls." },
  { day: 11, kaurava: "Drona", pandava: "Dhrishtadyumna", kv: "shakata", pv: null, img: "war", events: "Drona is crowned commander and promises to capture Yudhishthira. Karna enters the war.", deaths: [], turning: "Karna finally fights." },
  { day: 12, kaurava: "Drona", pandava: "Dhrishtadyumna", kv: "garuda", pv: "ardhachandra", img: "war", events: "The Samshaptakas lure Arjuna away. Bhagadatta attacks on his elephant Supratika; Arjuna kills him.", deaths: ["Bhagadatta"], turning: "Yudhishthira narrowly escapes capture." },
  { day: 13, kaurava: "Drona", pandava: "Dhrishtadyumna", kv: "chakra", pv: null, img: "war", events: "Drona forms the Chakravyuha. Abhimanyu enters; Jayadratha blocks the others. Abhimanyu is killed by six warriors.", deaths: ["Abhimanyu"], turning: "Arjuna's vow against Jayadratha." },
  { day: 14, kaurava: "Drona", pandava: "Dhrishtadyumna", kv: "shakata", pv: null, img: "war", events: "Arjuna kills Jayadratha at sunset. Bhurishravas dies. The war continues by torchlight; Karna kills Ghatotkacha with the Vasavi Shakti.", deaths: ["Jayadratha", "Bhurishravas", "Somadatta", "Ghatotkacha"], turning: "The night battle; Karna spends his unfailing spear." },
  { day: 15, kaurava: "Drona", pandava: "Dhrishtadyumna", kv: null, pv: null, img: "war", events: "'Ashwatthama is dead.' Drona lays down his arms and is killed by Dhrishtadyumna. Ashwatthama fires the Narayanastra.", deaths: ["Drona", "Drupada", "Virata (traditional)"], turning: "Yudhishthira's half-truth." },
  { day: 16, kaurava: "Karna", pandava: "Dhrishtadyumna", kv: "makara", pv: "ardhachandra", img: "war", events: "Karna takes command. Bhima kills Dushasana and keeps his vow.", deaths: ["Dushasana"], turning: "Draupadi's humiliation avenged." },
  { day: 17, kaurava: "Karna", pandava: "Dhrishtadyumna", kv: null, pv: null, img: "war", events: "Karna's wheel sinks; he is killed by Arjuna at the end of the day.", deaths: ["Karna"], turning: "The third commander falls." },
  { day: 18, kaurava: "Shalya", pandava: "Dhrishtadyumna", kv: null, pv: null, img: "hero", events: "Yudhishthira kills Shalya; Sahadeva kills Shakuni; Duryodhana flees to the lake and is struck down by Bhima. At night, Ashwatthama raids the sleeping camp.", deaths: ["Shalya", "Shakuni", "Duryodhana (mortally wounded)"], turning: "The war ends; the night raid is its last act." },
];

export const DEEP_DIVES = [
  { id: "gita", title: "The Gita Upadesha", img: "gita" as ImgKey, text: "The chariot stops in the no-man's land. Arjuna lowers his bow, and Krishna speaks in 700 verses: of the imperishable self, of action without clinging, of devotion and knowledge. It is the most-read passage of the epic." },
  { id: "chakra", title: "Abhimanyu and the Chakravyuha", img: "war" as ImgKey, text: "On day 13, Drona forms a spiral formation. Abhimanyu enters, but cannot exit. Six warriors surround him, breaking the rules. His death alters the war's tone." },
  { id: "arrows", title: "Bhishma's Bed of Arrows", img: "arrows" as ImgKey, text: "On day 10, with Shikhandi in front of Arjuna, Bhishma lowers his bow. He falls onto a bed of arrows and lives fifty-eight more nights." },
  { id: "wheel", title: "Karna's Wheel", img: "war" as ImgKey, text: "On day 17, Karna's chariot wheel sinks into the earth. He calls to Arjuna to pause, and Krishna answers with the injustices of the dice game." },
  { id: "night", title: "The Night Battle", img: "hero" as ImgKey, text: "On the night of day 14, torches light the field. Ghatotkacha's rakshasa army ravages the Kauravas. Karna spends his only unfailing weapon." },
  { id: "lake", title: "Duryodhana at the Lake", img: "dwarka" as ImgKey, text: "The last Kaurava king walks into the lake Dvaipayana and holds the water solid. Insulted into emerging, he fights Bhima with the mace." },
];

/* ───────────── LIFE ───────────── */
export interface LifeRoom { id: string; title: string; img: ImgKey; pos: string; intro: string; facts: string[]; spots: { x: number; y: number; label: string; text: string }[]; caution: string; }
export const LIFE: LifeRoom[] = [
  { id: "kingship", title: "Kingship and Governance", img: "court", pos: "50% 50%", intro: "A king in the epic is a protector, a judge and a ritual centre. His assembly (sabha) contains ministers, priests, elders and warriors, and his power depends on counsel as much as arms.", facts: ["Ministers: the Shanti Parva lists a council of eight advisors.", "Spies (chara) report from inside and outside the kingdom.", "Taxes: a sixth part of produce is a typical share."], spots: [{ x: 50, y: 40, label: "Sabha", text: "The assembly hall was the court of law and counsel." }, { x: 30, y: 70, label: "Elders", text: "Elders like Bhishma and Vidura advised kings." }], caution: "The idealised king of Shanti Parva is a literary model, not a documented administration." },
  { id: "army", title: "The Four-fold Army", img: "war", pos: "50% 50%", intro: "An akshauhini is a full army of four limbs (chaturanga): chariots, elephants, cavalry and infantry, in fixed ratios.", facts: ["1 akshauhini: 21,870 chariots, 21,870 elephants, 65,610 horses, 109,350 foot soldiers (as listed in the text).", "Eighteen akshauhinis fought: eleven for the Kauravas, seven for the Pandavas.", "The numbers are symbolic and almost certainly exaggerated."], spots: [{ x: 35, y: 55, label: "Chariots", text: "The war chariot carried a warrior and a charioteer." }, { x: 70, y: 50, label: "Elephants", text: "War elephants broke formations." }], caution: "Scholars regard these numbers as epic hyperbole." },
  { id: "gurukula", title: "Gurukula and Education", img: "life", pos: "30% 50%", intro: "Boys studied with a teacher in his home. Princes learned the Vedas, statecraft and weapons.", facts: ["Students served their teacher and received instruction free, then gave a dakshina on leaving.", "Drona taught the Kuru princes in Hastinapura; Kripa before him.", "Access was restricted by birth: Ekalavya's story shows the cost."], spots: [{ x: 40, y: 45, label: "Teacher's seat", text: "Instruction was oral; students memorised verses." }], caution: "Educational access was limited by varna; the epic records its injustices." },
  { id: "clothing", title: "Clothing and Jewelry", img: "life", pos: "70% 40%", intro: "A lower garment (dhoti or antariya), an upper cloth (uttariya), turbans or crowns for the elite, and jewellery including earrings, necklaces, armlets and bangles.", facts: ["Men and women both wore jewellery.", "Cotton, silk and wool are mentioned.", "Warriors wore armor (kavacha) and diadems."], spots: [{ x: 40, y: 60, label: "Uttariya", text: "The scarf-like upper cloth, used as a sign of respect when removed." }], caution: "Descriptions are idealised and drawn from text." },
  { id: "food", title: "Food and Farming", img: "life", pos: "50% 70%", intro: "Rice, barley, wheat, pulses, milk, ghee and honey, fruits and meat for some. Cattle were wealth.", facts: ["A king's wealth is counted in cows.", "The Akshaya Patra story reflects concern for food security.", "Dietary rules varied by group."], spots: [{ x: 40, y: 75, label: "Market", text: "Grain and cattle markets." }], caution: "Dietary practices varied across communities and eras." },
  { id: "homes", title: "Homes and Cities", img: "hastinapura", pos: "50% 50%", intro: "Cities have moats, ramparts, gates and watchtowers; homes mix timber, mud-brick and thatch.", facts: ["Painted Grey Ware sites show mud-brick and wattle houses.", "The Maya Sabha is a literary dream of architecture.", "City planning of Dwarka is described in detail."], spots: [{ x: 25, y: 55, label: "Gate", text: "The main gate controlled entry and taxes." }, { x: 70, y: 65, label: "Moat", text: "A water-filled ditch." }], caution: "Epic descriptions are grander than archaeology supports." },
  { id: "rituals", title: "Rituals and Yajnas", img: "forest", pos: "60% 50%", intro: "Fire sacrifice was the centre of public life. The Rajasuya and Ashvamedha were royal rituals that confirmed sovereignty.", facts: ["Sacrificial fire (agni) carries offerings to the gods.", "Priests recited Vedic hymns.", "Rajasuya and Ashvamedha are state-level rites."], spots: [{ x: 60, y: 55, label: "Fire altar", text: "Brick altars laid out in geometric patterns." }], caution: "Ritual practice evolved considerably over centuries." },
  { id: "music", title: "Music, Dance and Games", img: "life", pos: "20% 60%", intro: "Veena, flute, drums and conch. Dance taught in royal houses, as when Arjuna taught Uttara. Dice and board games were popular, and dangerous.", facts: ["The veena and the flute appear often.", "Dice (aksha) was a royal pastime with high stakes.", "Chariot racing and wrestling were spectacles."], spots: [{ x: 55, y: 50, label: "Musicians", text: "Court musicians accompanied feasts." }], caution: "Instrument forms are inferred from later sources." },
  { id: "trade", title: "Trade and Rivers", img: "hastinapura", pos: "70% 70%", intro: "Rivers were highways. Boats carried goods and people along the Ganga, Yamuna and Sarasvati, linking forest, field and city.", facts: ["Merchants (vanik) formed guilds.", "Caravans crossed from Gandhara in the north-west.", "Horses came from the north-west."], spots: [{ x: 70, y: 75, label: "Boats", text: "River craft carried grain, cloth and people." }], caution: "Trade networks grew well after the probable epic period." },
  { id: "healing", title: "Healing and Knowledge", img: "life", pos: "40% 40%", intro: "Physicians (vaidya) used herbs, surgery and mantras. Arrow-extraction and wound healing are described.", facts: ["Arrow wounds were treated by surgeons.", "The text mentions medicinal herbs.", "Knowledge was passed orally and in palm-leaf manuscripts later."], spots: [{ x: 35, y: 55, label: "Healer", text: "Healers worked on battlefield wounds." }], caution: "Medical detail is literary, not clinical." },
  { id: "women", title: "Women in the Epic", img: "court", pos: "20% 50%", intro: "Women speak, argue, curse, rule and choose. Draupadi, Kunti, Gandhari, Satyavati, Ulupi and Chitrangada all shape the story, but their agency is limited by the structures around them.", facts: ["Swayamvara allowed some brides to choose.", "Women could rule as regents.", "Draupadi's question is a challenge to legal manhandling."], spots: [{ x: 45, y: 50, label: "Draupadi's question", text: "The epic's most debated legal moment." }], caution: "The text both reveals and enforces patriarchy; both must be read." },
  { id: "society", title: "Social Structure", img: "life", pos: "50% 40%", intro: "The text presents four varnas (brahmana, kshatriya, vaishya, shudra) and many mixed groups. Birth shapes opportunity: Karna and Ekalavya are denied things because of it.", facts: ["Karna's life is a critique of birth-based worth.", "Ekalavya was denied lessons.", "Vidura, born to a maid, is a statesman."], spots: [{ x: 50, y: 50, label: "A mixed society", text: "The epic is full of characters who strain at categories." }], caution: "The epic depicts a hierarchy without endorsing every injustice; this site does not endorse discrimination." },
];

/* ───────────── MAP ───────────── */
export interface Region { id: string; name: string; x: number; y: number; r: number; side: "P" | "K" | "N"; note: string; rulers: string; chars: string[]; }
export const REGIONS: Region[] = [
  { id: "kuru", name: "Kuru", x: 455, y: 262, r: 34, side: "K", note: "Heartland of the epic between the Ganga and Yamuna, with the capital at Hastinapura.", rulers: "Dhritarashtra, Duryodhana, later Yudhishthira", chars: ["duryodhana", "yudhishthira"] },
  { id: "panchala", name: "Panchala", x: 525, y: 295, r: 30, side: "P", note: "Drupada's kingdom; ally of the Pandavas through Draupadi.", rulers: "Drupada, Dhrishtadyumna", chars: ["drupada", "draupadi"] },
  { id: "matsya", name: "Matsya", x: 390, y: 355, r: 28, side: "P", note: "Where the Pandavas hid.", rulers: "Virata", chars: ["virata", "uttara"] },
  { id: "surasena", name: "Surasena", x: 440, y: 345, r: 24, side: "P", note: "Mathura region, Krishna's ancestral land.", rulers: "Vrishni and Andhaka leaders", chars: ["krishna", "satyaki"] },
  { id: "dwaraka", name: "Dwaraka", x: 240, y: 480, r: 30, side: "N", note: "Krishna's island capital; its army fought for Duryodhana, Krishna himself for Arjuna.", rulers: "Krishna, Balarama", chars: ["krishna", "balarama"] },
  { id: "gandhara", name: "Gandhara", x: 150, y: 170, r: 34, side: "K", note: "Home of Gandhari and Shakuni.", rulers: "Subala, Shakuni", chars: ["gandhari", "shakuni"] },
  { id: "kamboja", name: "Kamboja", x: 190, y: 95, r: 26, side: "K", note: "North-western horse-breeders, allied to the Kauravas.", rulers: "Sudakshina", chars: [] },
  { id: "sindhu", name: "Sindhu", x: 200, y: 320, r: 30, side: "K", note: "Jayadratha's kingdom along the Indus.", rulers: "Jayadratha", chars: ["jayadratha"] },
  { id: "madra", name: "Madra", x: 330, y: 180, r: 26, side: "K", note: "Shalya's kingdom; Madri's homeland.", rulers: "Shalya", chars: ["shalya", "madri"] },
  { id: "trigarta", name: "Trigarta", x: 400, y: 160, r: 22, side: "K", note: "Hill kingdom whose Samshaptakas lured Arjuna.", rulers: "Susharma", chars: [] },
  { id: "kashi", name: "Kashi", x: 645, y: 345, r: 26, side: "P", note: "Home of Amba, Ambika and Ambalika.", rulers: "Kashi kings", chars: [] },
  { id: "kosala", name: "Kosala", x: 610, y: 275, r: 26, side: "K", note: "Ayodhya's realm.", rulers: "Brihadbala", chars: [] },
  { id: "videha", name: "Videha", x: 705, y: 260, r: 24, side: "N", note: "Janaka's old kingdom.", rulers: "Videha kings", chars: [] },
  { id: "magadha", name: "Magadha", x: 745, y: 335, r: 30, side: "K", note: "Jarasandha's empire.", rulers: "Jarasandha, then Sahadeva (son)", chars: ["jarasandha"] },
  { id: "anga", name: "Anga", x: 815, y: 345, r: 26, side: "K", note: "Karna's kingdom.", rulers: "Karna", chars: ["karna"] },
  { id: "vanga", name: "Vanga", x: 885, y: 430, r: 24, side: "K", note: "Eastern delta kingdom.", rulers: "Vanga kings", chars: [] },
  { id: "kalinga", name: "Kalinga", x: 805, y: 520, r: 28, side: "K", note: "Eastern coast realm, fought for Duryodhana.", rulers: "Srutayudha", chars: [] },
  { id: "chedi", name: "Chedi", x: 530, y: 425, r: 26, side: "P", note: "Shishupala's old land; later ally.", rulers: "Dhrishtaketu", chars: ["shishupala"] },
  { id: "avanti", name: "Avanti", x: 440, y: 475, r: 28, side: "K", note: "Malwa region.", rulers: "Vinda and Anuvinda", chars: [] },
  { id: "vidarbha", name: "Vidarbha", x: 525, y: 590, r: 28, side: "N", note: "Rukmini's homeland.", rulers: "Bhishmaka, Rukmi", chars: [] },
  { id: "saurashtra", name: "Saurashtra", x: 210, y: 430, r: 24, side: "N", note: "Peninsular coast region.", rulers: "Various", chars: [] },
  { id: "pragjyotisha", name: "Pragjyotisha", x: 920, y: 225, r: 26, side: "K", note: "Bhagadatta's eastern kingdom.", rulers: "Bhagadatta", chars: ["bhagadatta"] },
];
export const RIVERS = [
  { id: "sindhu", name: "Sindhu (Indus)", d: "M180,60 C215,190 185,300 225,410 L245,520", dash: false },
  { id: "ganga", name: "Ganga", d: "M480,150 C500,230 560,300 650,350 S800,390 890,440", dash: false },
  { id: "yamuna", name: "Yamuna", d: "M450,150 C435,240 450,330 570,375 L620,360", dash: false },
  { id: "sarasvati", name: "Sarasvati (vanishing)", d: "M405,200 C390,300 330,420 275,500", dash: true },
];
export const ROUTES: Record<string, { name: string; color: string; note: string; stops: { x: number; y: number; label: string; text: string }[] }> = {
  exile: { name: "Pandava exile (interpretive)", color: "#4ade80", note: "A reconstruction of the exile's major stops.", stops: [
    { x: 455, y: 292, label: "Indraprastha", text: "They leave the city after the second dice game." },
    { x: 380, y: 270, label: "Kamyaka Forest", text: "The longest stay of the exile." },
    { x: 470, y: 130, label: "Himalaya", text: "Arjuna goes alone to win the Pashupata." },
    { x: 570, y: 300, label: "Naimisha", text: "Pilgrimage visits across the plain." },
    { x: 610, y: 365, label: "Prayaga", text: "Where the Ganga meets the Yamuna." },
    { x: 730, y: 355, label: "Gaya", text: "Pilgrimage in the east." },
    { x: 390, y: 360, label: "Virata Nagara", text: "The thirteenth year in disguise." },
  ] },
  krishna: { name: "Krishna's peace mission", color: "#38bdf8", note: "From Dwarka to Hastinapura via Upaplavya.", stops: [
    { x: 240, y: 480, label: "Dwarka", text: "He sets out with Satyaki." },
    { x: 400, y: 350, label: "Upaplavya", text: "The Pandava camp near Virata." },
    { x: 480, y: 270, label: "Hastinapura", text: "He asks for five villages." },
  ] },
  arjuna: { name: "Arjuna's pilgrimage", color: "#60a5fa", note: "His twelve-year exile for breaking the household rule.", stops: [
    { x: 455, y: 292, label: "Indraprastha", text: "Leaves for his pilgrimage." },
    { x: 470, y: 170, label: "Gangadvara", text: "Meets Ulupi." },
    { x: 920, y: 225, label: "Manipura", text: "Meets Chitrangada; Babruvahana is born." },
    { x: 240, y: 480, label: "Dwarka/Prabhasa", text: "Meets Krishna and marries Subhadra." },
  ] },
  karna: { name: "Karna's life", color: "#fbbf24", note: "From the river to Kurukshetra.", stops: [
    { x: 600, y: 340, label: "Ganga", text: "Found in a basket." },
    { x: 480, y: 270, label: "Hastinapura", text: "The tournament." },
    { x: 815, y: 345, label: "Anga", text: "Crowned king." },
    { x: 440, y: 235, label: "Kurukshetra", text: "The final field." },
  ] },
};

/* ───────────── DYNASTY ───────────── */
export type EdgeKind = "parent" | "spouse" | "sibling" | "guru" | "friend" | "foe";
export interface DNode { id: string; label: string; gen: number; line: "Kuru" | "Yadava" | "Panchala" | "Gandhara" | "Other"; }
export const DNODES: DNode[] = [
  { id: "kuru", label: "Kuru", gen: 0, line: "Kuru" },
  { id: "shantanu", label: "Shantanu", gen: 1, line: "Kuru" }, { id: "ganga", label: "Ganga", gen: 1, line: "Other" }, { id: "satyavati", label: "Satyavati", gen: 1, line: "Other" },
  { id: "bhishma", label: "Bhishma", gen: 2, line: "Kuru" }, { id: "vichitravirya", label: "Vichitravirya", gen: 2, line: "Kuru" }, { id: "vyasa", label: "Vyasa", gen: 2, line: "Other" }, { id: "ambika", label: "Ambika", gen: 2, line: "Other" }, { id: "ambalika", label: "Ambalika", gen: 2, line: "Other" },
  { id: "dhritarashtra", label: "Dhritarashtra", gen: 3, line: "Kuru" }, { id: "gandhari", label: "Gandhari", gen: 3, line: "Gandhara" }, { id: "shakuni", label: "Shakuni", gen: 3, line: "Gandhara" }, { id: "pandu", label: "Pandu", gen: 3, line: "Kuru" }, { id: "kunti", label: "Kunti", gen: 3, line: "Yadava" }, { id: "madri", label: "Madri", gen: 3, line: "Other" }, { id: "vidura", label: "Vidura", gen: 3, line: "Kuru" }, { id: "vasudeva", label: "Vasudeva", gen: 3, line: "Yadava" }, { id: "drupada", label: "Drupada", gen: 3, line: "Panchala" },
  { id: "duryodhana", label: "Duryodhana", gen: 4, line: "Kuru" }, { id: "dushasana", label: "Dushasana", gen: 4, line: "Kuru" }, { id: "karna", label: "Karna", gen: 4, line: "Other" }, { id: "yudhishthira", label: "Yudhishthira", gen: 4, line: "Kuru" }, { id: "bhima", label: "Bhima", gen: 4, line: "Kuru" }, { id: "arjuna", label: "Arjuna", gen: 4, line: "Kuru" }, { id: "nakula", label: "Nakula", gen: 4, line: "Kuru" }, { id: "sahadeva", label: "Sahadeva", gen: 4, line: "Kuru" }, { id: "draupadi", label: "Draupadi", gen: 4, line: "Panchala" }, { id: "dhrishtadyumna", label: "Dhrishtadyumna", gen: 4, line: "Panchala" }, { id: "krishna", label: "Krishna", gen: 4, line: "Yadava" }, { id: "balarama", label: "Balarama", gen: 4, line: "Yadava" }, { id: "subhadra", label: "Subhadra", gen: 4, line: "Yadava" },
  { id: "abhimanyu", label: "Abhimanyu", gen: 5, line: "Kuru" }, { id: "uttara", label: "Uttara", gen: 5, line: "Other" }, { id: "ghatotkacha", label: "Ghatotkacha", gen: 5, line: "Kuru" }, { id: "hidimbi", label: "Hidimbi", gen: 4, line: "Other" },
  { id: "parikshit", label: "Parikshit", gen: 6, line: "Kuru" }, { id: "janamejaya", label: "Janamejaya", gen: 7, line: "Kuru" },
];
export const DEDGES: [string, string, EdgeKind][] = [
  ["kuru", "shantanu", "parent"], ["shantanu", "ganga", "spouse"], ["shantanu", "satyavati", "spouse"],
  ["shantanu", "bhishma", "parent"], ["ganga", "bhishma", "parent"], ["shantanu", "vichitravirya", "parent"], ["satyavati", "vichitravirya", "parent"], ["satyavati", "vyasa", "parent"],
  ["vichitravirya", "ambika", "spouse"], ["vichitravirya", "ambalika", "spouse"],
  ["vyasa", "dhritarashtra", "parent"], ["ambika", "dhritarashtra", "parent"], ["vyasa", "pandu", "parent"], ["ambalika", "pandu", "parent"], ["vyasa", "vidura", "parent"],
  ["dhritarashtra", "gandhari", "spouse"], ["gandhari", "shakuni", "sibling"], ["pandu", "kunti", "spouse"], ["pandu", "madri", "spouse"], ["vasudeva", "kunti", "sibling"],
  ["dhritarashtra", "duryodhana", "parent"], ["gandhari", "duryodhana", "parent"], ["dhritarashtra", "dushasana", "parent"], ["gandhari", "dushasana", "parent"], ["duryodhana", "dushasana", "sibling"],
  ["kunti", "karna", "parent"], ["pandu", "yudhishthira", "parent"], ["kunti", "yudhishthira", "parent"], ["pandu", "bhima", "parent"], ["kunti", "bhima", "parent"], ["pandu", "arjuna", "parent"], ["kunti", "arjuna", "parent"],
  ["pandu", "nakula", "parent"], ["madri", "nakula", "parent"], ["pandu", "sahadeva", "parent"], ["madri", "sahadeva", "parent"],
  ["yudhishthira", "bhima", "sibling"], ["bhima", "arjuna", "sibling"], ["arjuna", "nakula", "sibling"], ["nakula", "sahadeva", "sibling"], ["karna", "arjuna", "sibling"],
  ["drupada", "draupadi", "parent"], ["drupada", "dhrishtadyumna", "parent"], ["draupadi", "dhrishtadyumna", "sibling"],
  ["draupadi", "yudhishthira", "spouse"], ["draupadi", "bhima", "spouse"], ["draupadi", "arjuna", "spouse"], ["draupadi", "nakula", "spouse"], ["draupadi", "sahadeva", "spouse"],
  ["vasudeva", "krishna", "parent"], ["vasudeva", "balarama", "parent"], ["vasudeva", "subhadra", "parent"], ["krishna", "balarama", "sibling"], ["krishna", "subhadra", "sibling"],
  ["arjuna", "subhadra", "spouse"], ["arjuna", "abhimanyu", "parent"], ["subhadra", "abhimanyu", "parent"], ["abhimanyu", "uttara", "spouse"],
  ["bhima", "hidimbi", "spouse"], ["bhima", "ghatotkacha", "parent"], ["hidimbi", "ghatotkacha", "parent"],
  ["abhimanyu", "parikshit", "parent"], ["uttara", "parikshit", "parent"], ["parikshit", "janamejaya", "parent"],
  ["drona", "arjuna", "guru"], ["krishna", "arjuna", "friend"], ["karna", "duryodhana", "friend"], ["arjuna", "karna", "foe"], ["bhima", "duryodhana", "foe"],
];
