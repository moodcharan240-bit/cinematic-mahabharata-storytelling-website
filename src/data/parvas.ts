import type { ImgKey } from "./images";
import { NARRATION_EXPANSIONS } from "./narration-expansions";

export interface Parva {
  id: string;
  n: number;
  name: string;
  dev: string;
  hi: string;
  te: string;
  title: string;
  img: ImgKey;
  place: string;
  time: string;
  hue: number;
  chars: string[];
  quick: string;
  epic: string[];
  moment: { title: string; text: string };
  dharma: string;
  scholar: string;
}

const PARVA_BASE: Parva[] = [
  {
    id: "prologue", n: 0, name: "Prologue", dev: "प्रस्तावना", hi: "प्रस्तावना", te: "ప్రస్తావన", title: "Before the Epic", img: "hero", place: "naimisha", time: "The telling, long after the war", hue: 20,
    chars: ["vyasa", "parikshit", "sanjaya"],
    quick: "A king named Janamejaya sits at a great sacrifice and asks to hear how his ancestors destroyed one another. The sage Vyasa, who lived through it all, has composed the story. It is told in a forest to listening sages, a tale within a tale within a tale, and it begins with a warning: what is here is here, and what is not here is nowhere.",
    epic: [
      "Begin with the listening. In a forest called Naimisha, where the sages sat through a twelve-year sacrifice, a bard arrived with dust on his sandals and a story in his chest. They asked him for the oldest thing he knew. He answered with a sentence that has been repeated for two thousand years: the tale that Vyasa made, and that Vaishampayana once told to a king.",
      "The king was Janamejaya, son of Parikshit, great-grandson of Arjuna. He was performing a sacrifice meant to burn every serpent in the world, and in the pause between offerings he asked the question every descendant eventually asks: what did our fathers do? Why did the best of them kill one another on a flat brown plain, and who was to blame?",
      "So the story comes to us wrapped in listeners. A sage tells a king; a bard tells the sages; and now a voice, perhaps yours, tells it again. Vyasa promised that nothing of dharma, wealth, desire or liberation could be found elsewhere that was not found here first. It is a large boast. Let us see whether it holds.",
      "Tradition adds a charming scene: that Vyasa asked Ganesha to write it down, and the god agreed on one condition, that the sage never pause. Vyasa made his own condition, that the god must understand each verse before writing it. When the sage needed rest, he dropped in a knot of riddle verses. This detail is loved, but it is not in every manuscript of the epic.",
      "Hold one thing as you enter. The epic was first called Jaya, 'victory.' It grew into Bharata, and then into Mahabharata, the great story of the Bharatas. Somewhere in that growth the word 'victory' became a question mark. You will feel it by the end.",
    ],
    moment: { title: "The Promise of Vyasa", text: "'What is found here may be found elsewhere; what is not found here is found nowhere.' The epic opens by claiming to hold the whole of human experience." },
    dharma: "If a story claims to contain everything, what is it asking you to bring to it?",
    scholar: "The critical edition prepared at the Bhandarkar Oriental Research Institute (BORI, 1933-66) reconstructs a text of roughly 75,000 verses from hundreds of manuscripts. The Ganesha-as-scribe episode is absent from the critical text and is marked here as Tradition.",
  },
  {
    id: "adi", n: 1, name: "Adi Parva", dev: "आदि पर्व", hi: "आदि पर्व", te: "ఆది పర్వము", title: "The Book of Beginnings", img: "hastinapura", place: "hastinapura", time: "Generations before the war", hue: 28,
    chars: ["shantanu", "ganga", "satyavati", "bhishma", "vyasa", "pandu", "kunti", "dhritarashtra", "gandhari", "drona", "kripi", "karna", "duryodhana", "yudhishthira", "arjuna"],
    quick: "King Shantanu loses his heart twice: first to the river goddess Ganga, then to a fisherman's daughter. Their son Devavrata renounces the throne and marries nothing, earning the name Bhishma. The line passes through a blind king and a pale one, and a hundred sons and five are born into a house already divided. Teachers train them; a tournament shows who is who; and a rivalry between Arjuna and the unknown Karna begins.",
    epic: [
      "A king walks the bank of the Ganga and meets a woman who asks only that he never question her. She drowns her first seven children, and he says nothing. At the eighth he cannot, and she leaves, taking the boy with her. He returns years later as Devavrata, a prince raised by gods and sages. Their love ends in silence, but it gives Hastinapura its greatest man.",
      "Years pass, and the king wishes to marry Satyavati, whose father demands that her sons rule. Devavrata hears the condition from the shadows. He goes to the fisherman and swears away his own throne. Then, because the old man still frets, he swears away fatherhood itself. The heavens rain flowers and name him Bhishma, the terrible. Every tragedy of the epic can be traced, if you like, to the generosity of that one night.",
      "Vyasa fathers the next generation: Dhritarashtra, born blind; Pandu, born pale; and Vidura, wise and born to a maid. The blind prince is passed over for the throne. Pandu rules and then, cursed for killing a mating deer, retires to the forest where Kunti, using a mantra she was given, calls the gods to father his sons. Yudhishthira, Bhima and Arjuna are born. Madri's twins follow.",
      "Pandu dies. The sons come home to Hastinapura, and the cousins grow up in the same courtyards with different hungers. Bhima is strong, Duryodhana is proud, Arjuna is peerless under Drona. At a tournament, a stranger in golden armor matches Arjuna shot for shot and is denied a contest because he cannot name his lineage. Duryodhana crowns him king of Anga on the spot. His name is Karna, and he will not forget who stood up for him.",
    ],
    moment: { title: "The Vow of Bhishma", text: "A young prince renounces crown and fatherhood so that his father may be happy. The sacrifice is magnificent. It is also the seed of the war." },
    dharma: "When a vow gives up your own future for someone else's happiness, whose burden is it, really?",
    scholar: "The Adi Parva is the longest book in the critical edition and layers genealogies, frame stories and episodes like Shakuntala's and Yayati's. Scholars debate how much of the dynastic material is later accretion. Bhishma's celibacy vow is told with minor variation across recensions.",
  },
  {
    id: "sabha", n: 2, name: "Sabha Parva", dev: "सभा पर्व", hi: "सभा पर्व", te: "సభా పర్వము", title: "The Book of the Assembly Hall", img: "court", place: "indraprastha", time: "About 13 years before the war", hue: 340,
    chars: ["yudhishthira", "draupadi", "krishna", "duryodhana", "shakuni", "dushasana", "karna", "bhima", "arjuna", "vidura", "dhritarashtra", "maya", "jarasandha", "shishupala"],
    quick: "The Pandavas receive the wasteland of Khandavaprastha and, with Krishna's help and the architect Maya's genius, raise the gleaming city of Indraprastha. Yudhishthira performs the Rajasuya sacrifice and is crowned emperor. Duryodhana, humiliated in the Maya Sabha, plots with Shakuni. A dice game is arranged, and Yudhishthira loses everything, including his brothers and his wife. Draupadi's question echoes unanswered through the hall.",
    epic: [
      "Watch a forest burn and a city rise from the ashes. Krishna and Arjuna help Agni devour Khandava, sparing only a few, among them the architect Maya, who repays the debt by building a hall of illusion: floors like water, pools like marble. Indraprastha glitters. Yudhishthira's Rajasuya sacrifice turns it into the center of the world. Jarasandha is cut down by Bhima's cunning; Shishupala is undone by his own hundredth insult to Krishna.",
      "At the feast, Duryodhana walks through the Maya Sabha and mistakes glass for ground, water for floor. He falls, soaked; the court laughs; Draupadi's maids laugh. The tradition says Draupadi herself mocked him, but the critical text hardly supports that. What it does give us is Duryodhana's face, burning. He goes home hollow with envy and tells his uncle Shakuni what he cannot bear.",
      "Shakuni has a plan that needs no sword. Yudhishthira cannot refuse a challenge to dice, and cannot play it well. Over a long evening in Hastinapura, he stakes jewels, chariots, kingdom, brothers, himself, and finally Draupadi. Dushasana drags her into the hall. She asks a question that no elder can answer: did he lose himself first, or me?",
      "The court is silent. Vidura protests; Vikarna dares to speak; Karna sneers. Bhima swears to break the thigh of Duryodhana and drink Dushasana's blood. Dhritarashtra, shaken by omens, gives her boons and returns the Pandavas' freedom. It does not last. One more game is arranged, and the sons of Pandu walk into the forest for twelve years, with a thirteenth hidden.",
    ],
    moment: { title: "The Dice Game", text: "In a hall full of the wise, one woman asks the question that nobody can answer. The silence of the elders is the real tragedy." },
    dharma: "When the law and justice disagree, what does a decent person in the room do?",
    scholar: "Draupadi's disrobing is intensified in later retellings. In the critical edition, she is dragged by the hair and the cloth is unending; Krishna's intervention is itself a later interpolation in many manuscripts. We treat the miraculous cloth as Tradition and follow the text's emphasis on the court's silence.",
  },
  {
    id: "vana", n: 3, name: "Vana Parva", dev: "वन पर्व", hi: "वन पर्व", te: "అరణ్య పర్వము", title: "The Book of the Forest", img: "forest", place: "kamyaka", time: "12 years of exile", hue: 130,
    chars: ["yudhishthira", "draupadi", "bhima", "arjuna", "hanuman", "karna", "markandeya", "durvasa", "jayadratha", "indra"],
    quick: "In twelve years of forest exile the Pandavas hear stories from sages, from Nala and Damayanti to Savitri. Arjuna journeys to the Himalayas and earns the Pashupata from Shiva. Bhima meets Hanuman on a path of lotus. Yudhishthira answers the questions of a yaksha and revives his brothers. Duryodhana tries to humiliate them and is rescued by Arjuna. Karna's divine armor is quietly marked for loss.",
    epic: [
      "The forest is not a punishment in the text. It is a school. Sages arrive with stories, and the longest of them are about people who lost everything and learned something: Nala who gambled away a kingdom, Savitri who argued with Death. Yudhishthira listens like a man trying to find his own face in them.",
      "Arjuna goes north alone. On a mountain slope he fights a hunter over a boar, and loses, and bows to find Shiva himself. The god gives him the Pashupata. In Indra's heaven he trains with Chitrasena, and the apsara Urvashi, spurned, curses him with a year of lost manhood, which later becomes his disguise. Meanwhile Bhima, hunting a lotus for Draupadi, finds an old monkey blocking the path, who asks him to move his tail. He cannot. It is Hanuman, his half-brother in the wind.",
      "A subtler test comes at a lake. A yaksha has killed four brothers who drank without answering. Yudhishthira, patient, answers a hundred questions, among them: what is the greatest wonder? 'That every day creatures enter Death's house, and the rest believe they will live forever.' The yaksha is Dharma himself, his father. He restores the brothers and grants a boon.",
      "Elsewhere, Duryodhana comes to the forest to flaunt his prosperity. The gandharvas capture him, and it is Yudhishthira who sends Arjuna to free him. The grateful king returns to Hastinapura humiliated, and it is Karna who persuades him that only war will salve his pride.",
    ],
    moment: { title: "The Yaksha's Questions", text: "Four brothers lie dead at a lake. The one who stays calm enough to answer riddles is the one who brings them back." },
    dharma: "Is wisdom the ability to win, or the ability to stay steady while losing?",
    scholar: "The Vana Parva contains the epic's most diverse embedded tales, including a condensed Ramayana. Many scholars see it as a repository of independent narratives later folded into the Pandava story.",
  },
  {
    id: "virata", n: 4, name: "Virata Parva", dev: "विराट पर्व", hi: "विराट पर्व", te: "విరాట పర్వము", title: "The Book of the Hidden Year", img: "life", place: "virata", time: "Year 13 of exile", hue: 45,
    chars: ["yudhishthira", "bhima", "arjuna", "nakula", "sahadeva", "draupadi", "virata", "kichaka", "uttara", "abhimanyu", "bhishma"],
    quick: "For the thirteenth year the Pandavas must live unrecognized. They enter the court of King Virata in disguise: Yudhishthira as a dice-player, Bhima as a cook, Arjuna as the dance teacher Brihannala, the twins as herdsmen, and Draupadi as a maid. Bhima kills the predatory Kichaka. When Kaurava armies raid Virata's cattle, Arjuna defeats them single-handedly, and the year ends. Uttara, Virata's daughter, is married to Abhimanyu.",
    epic: [
      "They come to a stranger's gate with their weapons wrapped in a corpse's shroud and hung in a tree. Yudhishthira becomes a gambler with a gentle voice. Bhima feeds the palace and wrestles for sport. Nakula tends horses; Sahadeva, cattle. Arjuna, who can pull the Gandiva so hard that its string rings across the plain, wears bangles and teaches the princess to dance. Draupadi, the empress, becomes a handmaid with a warning: five husbands will kill any man who touches her.",
      "The one who tests it is Kichaka, the queen's brother and the army's general. Draupadi appeals to Bhima. In the dark of the dance hall, he waits in her place, and by morning Kichaka is a ball of flesh. The kingdom whispers, and a few at Hastinapura draw conclusions.",
      "Duryodhana's armies raid Virata's cattle, hoping to flush the exiles out. The king's young son Uttara takes Brihannala as charioteer and loses his nerve at the sight of Bhishma and Drona. Arjuna takes the weapons down from the tree. With the Gandiva sounding and Drona's blessing, he drives the Kaurava host back. Bhishma judges the year to have ended, and Duryodhana's complaint is ignored.",
      "Virata, awed, offers his daughter Uttara to Arjuna. Arjuna replies that he taught her as a daughter and gives her instead to his son Abhimanyu. The wedding feast is also the war council. Nobody there knows it yet, but the bride will be a widow within a year.",
    ],
    moment: { title: "The Bow Taken Down", text: "After a year of bangles and borrowed names, Arjuna lifts the Gandiva from a tree, and the plain remembers who he is." },
    dharma: "What is lost, and what is preserved, when a person lives a year under a false name?",
    scholar: "Scholars note the comedy of the Virata Parva: its disguise plot is lighter in tone than anything around it, yet the Kichaka episode shows the epic's anxiety about a woman's protection.",
  },
  {
    id: "udyoga", n: 5, name: "Udyoga Parva", dev: "उद्योग पर्व", hi: "उद्योग पर्व", te: "ఉద్యోగ పర్వము", title: "The Book of the Effort", img: "hastinapura", place: "hastinapura", time: "Months before the war", hue: 36,
    chars: ["krishna", "duryodhana", "arjuna", "yudhishthira", "karna", "kunti", "vidura", "bhishma", "dhritarashtra", "gandhari", "shalya", "sanjaya", "drupada"],
    quick: "Both sides seek allies. Duryodhana chooses Krishna's army and Arjuna chooses Krishna himself, unarmed. Krishna travels to Hastinapura as an envoy and asks for five villages. Duryodhana refuses even a needle's point of land. Krishna reveals his cosmic form in the court. Kunti meets Karna and tells him he is her eldest son; he refuses to switch sides but promises not to kill four of his brothers. War becomes inevitable.",
    epic: [
      "Dawn in Dwarka. Krishna is asleep when two men enter: Duryodhana sits at his head, Arjuna stands at his feet. When Krishna wakes he sees Arjuna first and offers a choice. One may have his armies, the other himself, unarmed and not fighting. Arjuna asks for Krishna. Duryodhana, delighted, takes the armies. Each thinks he has won.",
      "Krishna goes to Hastinapura as a peacemaker. He asks for five villages, nothing more. Duryodhana, who has convinced himself that land is power and pity is weakness, replies that he will not give even enough ground to hold a needle's point. When the king tries to bind Krishna, Krishna shows the court his universal form, and the elders cover their eyes. The warning could not be clearer.",
      "On the riverbank, Kunti walks to Karna in the dusk and tells him the truth: he is her firstborn, and the Pandavas are his brothers. She offers him a throne. He says he understands what she is offering, and what it costs. He says he owes everything to the man who gave him dignity, and he will not betray him. He promises only that of her five sons she will always have five: he will spare four.",
      "Behind him the world assembles. Shalya, tricked by Duryodhana into joining the Kauravas, is persuaded to drive Karna's chariot. Eighteen akshauhinis will be gathered, eleven for the Kauravas and seven for the Pandavas. The conch has not yet sounded, but everyone on the plain has already begun to mourn.",
    ],
    moment: { title: "Five Villages", text: "Krishna asks for five villages, the smallest possible price for peace. 'Not even a needle's point' is the answer that makes the war." },
    dharma: "What does it take for a person who is offered peace to say no?",
    scholar: "Krishna's Vishvarupa display in the court is told briefly in the critical edition and elaborated in later retellings. The Karna-Kunti meeting is textual; the specific promise to spare four sons is Karna's stated resolve.",
  },
  {
    id: "bhishma", n: 6, name: "Bhishma Parva", dev: "भीष्म पर्व", hi: "भीष्म पर्व", te: "భీష్మ పర్వము", title: "The Book of the Grandsire", img: "gita", place: "kurukshetra", time: "War days 1-10", hue: 210,
    chars: ["sanjaya", "krishna", "arjuna", "bhishma", "shikhandi", "yudhishthira", "duryodhana", "drona"],
    quick: "Sanjaya, granted divine sight, narrates the war to the blind king. On the first morning, Arjuna lowers his bow in despair, and Krishna speaks to him: the Bhagavad Gita. For ten days Bhishma commands the Kaurava host and lays waste to the Pandavas, until Shikhandi, whom he will not strike, stands in front of Arjuna. Bhishma falls onto a bed of arrows, choosing the moment of his own death.",
    epic: [
      "A blind king in a palace room asks a charioteer what is happening at Kurukshetra. Sanjaya, given sight beyond sight, tells him: the armies are drawn up, the conches have sounded, and Arjuna has asked to be driven between the lines. There he stands, bow slack, looking at teachers and cousins, saying he would rather lose than win this way.",
      "Krishna answers him, and what he says takes eighteen chapters and a lifetime to hear: that to act without clinging to the fruit is freedom, that the self cannot be killed, that duty well done is a form of worship. Arjuna listens. Then he lifts the bow. It is the quietest moment on the loudest field in literature.",
      "Ten days follow. Bhishma commands, and every day the Pandava army shrinks. He fights like a flood. Krishna, who has sworn not to take up arms, twice leaps from the chariot with a wheel in his hand, and twice Arjuna begs him back. On the ninth night, the Pandavas go to their grandsire and ask how he might be killed. He tells them himself.",
      "On the tenth day Shikhandi, once born a woman, rides in front of Arjuna. Bhishma lowers his bow; he will not shoot at one who was once a woman. Arjuna's arrows fill his body from head to toe, and he falls without touching the earth, held up by shafts. He asks for a pillow, and Arjuna gives him three arrows for his head. He asks for water, and Arjuna pierces the ground. He will wait for the sun to turn north before he dies.",
    ],
    moment: { title: "The Gita Begins", text: "Between two armies, a warrior puts down his bow, and a charioteer speaks until he picks it up again." },
    dharma: "Can an act be right when every outcome is grief?",
    scholar: "Many scholars treat the Bhagavad Gita (BhP 23-40) as a later insertion; others find it integral. The critical edition retains it. Its 700 verses are usually counted in 18 chapters. Shikhandi's gender history and Bhishma's reluctance is a textual point worth reading in full.",
  },
  {
    id: "drona", n: 7, name: "Drona Parva", dev: "द्रोण पर्व", hi: "द्रोण पर्व", te: "ద్రోణ పర్వము", title: "The Book of the Teacher", img: "war", place: "kurukshetra", time: "War days 11-15", hue: 12,
    chars: ["drona", "abhimanyu", "jayadratha", "arjuna", "ghatotkacha", "karna", "yudhishthira", "dhrishtadyumna", "bhima", "krishna", "ashwatthama", "satyaki", "bhurishravas"],
    quick: "Drona takes command and seeks to capture Yudhishthira. Arjuna is lured away; on day 13 Abhimanyu enters the Chakravyuha, which he knows how to enter but not to leave, and is killed by six warriors. Arjuna vows to kill Jayadratha before sunset, and Krishna hides the sun. The war continues through the night, Ghatotkacha falls to Karna's Vasavi Shakti, and on day 15 Drona lays down his arms after hearing 'Ashwatthama is dead.' Dhrishtadyumna kills him.",
    epic: [
      "Drona is eighty-five and fights like a man of twenty. He has a plan: take Yudhishthira alive. The Pandavas draw Arjuna away with challengers while the teacher builds a formation like a spinning wheel. Only four men on earth know how to break the Chakravyuha. Arjuna is far away. Abhimanyu, sixteen, knows how to go in. He doesn't know how to come out.",
      "He enters and the formation closes behind him. Six warriors surround him, and the text is clear that they break the rules of war to do it. His chariot is destroyed; his bow is cut; he fights on with a wheel in his hand. Then he is silent. When Arjuna hears, he swears that Jayadratha, who blocked the gate, will die before tomorrow's sunset or he will walk into fire.",
      "The sun goes down early, or seems to. Jayadratha steps out to see; Krishna dissolves the darkness; Arjuna's arrow takes his head. The war does not stop for night. Under torches, Ghatotkacha's demon army ravages the Kauravas until Karna, with no choice, uses the one weapon he saved for Arjuna. Krishna laughs for the first time that week.",
      "On the fifteenth day, Bhima kills an elephant named Ashwatthama and shouts the news to Drona. The teacher asks Yudhishthira, whom he trusts never to lie. Yudhishthira says it, and adds a mumble about the elephant that cannot be heard. His chariot, which had floated above the ground all his life, sinks to the earth. Drona lays down his weapons to meditate. Dhrishtadyumna, born from the fire to kill him, cuts off his head.",
    ],
    moment: { title: "Abhimanyu and the Chakravyuha", text: "A sixteen-year-old enters a formation he cannot leave, and the elders of the Kuru house break the rules of war to stop him." },
    dharma: "Does a half-truth told for victory count as a lie?",
    scholar: "The Abhimanyu episode is widely cited as the moment the epic's war ethics break down: the Kaurava warriors violate several niyamas. Yudhishthira's 'Ashwatthama hato, naro va kunjaro va' is in the critical text.",
  },
  {
    id: "karna", n: 8, name: "Karna Parva", dev: "कर्ण पर्व", hi: "कर्ण पर्व", te: "కర్ణ పర్వము", title: "The Book of the Charioteer's Son", img: "war", place: "kurukshetra", time: "War days 16-17", hue: 40,
    chars: ["karna", "shalya", "arjuna", "krishna", "dushasana", "bhima", "yudhishthira", "duryodhana"],
    quick: "Karna becomes commander and Shalya drives his chariot, needling him all day. Bhima kills Dushasana and keeps his vow. On the seventeenth day, as Karna tries to free his chariot wheel from the earth, he calls on Arjuna to remember the rules. Krishna reminds him of the dice game and Abhimanyu. Arjuna kills him. The Kaurava host, which had gathered its last hope in him, begins to unravel.",
    epic: [
      "Two days. That is all Karna gets as commander. He has waited his whole life for the chance to fight Arjuna in open combat, and fate hands him a charioteer who spends the journey mocking him. Shalya, Madra's king and Nakula's uncle, tells him again and again he is not a king, not a warrior, only the son of a driver. Karna fights anyway.",
      "On the sixteenth evening, Bhima keeps his vow. Dushasana is brought down; the vow is fulfilled exactly as sworn. The text does not look away from what it costs the one who fulfills it. Bhima, standing over the body, is not triumphant. He is a man who has carried a promise for thirteen years, and now has no more promise to carry.",
      "On the seventeenth day, Karna's wheel sinks into the earth, held there, tradition says, by an old curse. He leaps down, calling on Arjuna to pause, as the rules of war demand. Krishna answers with a list: where was the rule at the dice game? Where was it for Abhimanyu? Karna is silent. He tries to call on a weapon he has forgotten, and cannot.",
      "Arjuna's arrow ends him. The sun goes red. It is said that a light left his body and entered the sun. In the Pandava camp, Kunti sits alone. Yudhishthira does not yet know that the man he has just defeated was his brother. Truth waits for the war's end to arrive.",
    ],
    moment: { title: "Karna's Wheel", text: "A man who has been denied everything asks for fairness in his last hour, and is answered with a list of times fairness was denied to others." },
    dharma: "Is it right to ask for a rule you broke for others?",
    scholar: "The curses on Karna (Parashurama's forgetting of the Brahmastra, the Brahmin's wheel curse, Kunti's boon) are partly Adi/Karna Parva material and partly folk elaboration. The wheel incident is in the critical edition.",
  },
  {
    id: "shalya", n: 9, name: "Shalya Parva", dev: "शल्य पर्व", hi: "शल्य पर्व", te: "శల్య పర్వము", title: "The Book of the Last Day", img: "war", place: "kurukshetra", time: "War day 18", hue: 355,
    chars: ["shalya", "yudhishthira", "shakuni", "sahadeva", "duryodhana", "bhima", "balarama", "krishna"],
    quick: "Shalya leads the Kauravas for one day and is killed by Yudhishthira. Sahadeva kills Shakuni. Almost the whole army is gone, and Duryodhana flees to hide in a lake. The Pandavas find him; he agrees to fight Bhima with maces. Balarama arrives. Bhima, reminded by Krishna of his vow, strikes below the belt and breaks the king's thigh. Duryodhana lies dying, and he chooses his last commander.",
    epic: [
      "The last day is half a day. Shalya, who has been commander for hours, meets Yudhishthira, a man who has never been known as a warrior, and loses. Sahadeva ends Shakuni, whose dice made the war. Almost no one is left standing on the Kaurava side, and Duryodhana, who has lost brothers, friends, and allies, mounts his club and walks alone toward a lake.",
      "He dives in and, by the power of his skill, holds the water like a floor. The Pandavas stand at the edge. Yudhishthira shouts insults and offers him a duel with any weapon against any of them, and a kingdom if he wins. A proud man cannot refuse. He emerges, bleeding and shining.",
      "Balarama, who taught both Bhima and Duryodhana, arrives to watch. They fight for hours. Duryodhana is better. Krishna taps his own thigh, and Bhima remembers his vow in the Sabha. He strikes below the belt. The thigh breaks. Balarama, furious, raises his plough, and Krishna holds him back. Duryodhana, on the ground, says only that he has done everything a king should do.",
      "He lies in the dust and refuses pity. At night, three warriors find him: Ashwatthama, Kripa and Kritavarma. He names the young man commander of what is left of his army, and asks him for one thing. The text lets him say it plainly, and lets us decide what to do with it.",
    ],
    moment: { title: "Duryodhana at the Lake", text: "The proudest man in the epic walks into the water to hide, and walks out when he is insulted. That is the whole of him." },
    dharma: "If the cost of keeping a vow is breaking another, which one do you honor?",
    scholar: "Bhima's strike below the belt is the epic's most-discussed breach of war ethics. Balarama's anger, in the critical text, is real, and Krishna's justification is that a vow, once sworn, must be redeemed.",
  },
  {
    id: "sauptika", n: 10, name: "Sauptika Parva", dev: "सौप्तिक पर्व", hi: "सौप्तिक पर्व", te: "సౌప్తిక పర్వము", title: "The Book of the Sleeping Camp", img: "arrows", place: "kurukshetra", time: "The night after day 18", hue: 250,
    chars: ["ashwatthama", "kripa", "kritavarma", "dhrishtadyumna", "shikhandi", "krishna", "vyasa", "draupadi", "bhima"],
    quick: "In the night, Ashwatthama sees an owl kill sleeping crows and decides to do the same to the Pandava camp. He slays Dhrishtadyumna, Shikhandi and the five sons of Draupadi in their sleep. When the Pandavas pursue him, he launches the Brahmashira weapon; Arjuna answers with his own, and Vyasa and Narada intervene. Ashwatthama is made to give up the jewel from his brow and is cursed to wander for three thousand years.",
    epic: [
      "The war is over. The moon is up. Three men sit under a banyan tree on the edge of the field, and one of them cannot sleep. Ashwatthama watches an owl descend on a tree of sleeping crows and kill them one by one. He has been looking for a reason all night, and he has found one.",
      "Kripa and Kritavarma try to dissuade him. He is past hearing. He prays to Shiva, who enters him as a sword. Then he walks into the camp where the victors lie exhausted, and he kills them one at a time. Dhrishtadyumna dies first, then Shikhandi, then five young men, the sons of Draupadi, whose only offence was their father.",
      "At dawn Draupadi hears. For a woman who has lost her sons, a father, a brother, and her honor, grief has gone beyond tears. Bhima chases Ashwatthama; Arjuna follows. The young brahmin launches the Brahmashira, and Arjuna must answer, and Vyasa and Narada stand between the weapons, asking them both to be withdrawn. Arjuna can. Ashwatthama cannot.",
      "Krishna pronounces the sentence: the jewel on his forehead is taken, and he will wander wounded for three thousand years. Draupadi, handed the jewel, asks only that he be spared. The victory belongs to a house with no children left.",
    ],
    moment: { title: "The Night Attack", text: "The war is won, and in the dark a single act of revenge makes the winners the mourners." },
    dharma: "When the war is over, what is left to avenge?",
    scholar: "The Sauptika is regarded as one of the oldest strata in the epic by some scholars. Draupadi's plea to spare Ashwatthama is in the text.",
  },
  {
    id: "stri", n: 11, name: "Stri Parva", dev: "स्त्री पर्व", hi: "स्त्री पर्व", te: "స్త్రీ పర్వము", title: "The Book of the Women", img: "arrows", place: "kurukshetra", time: "Days after the war", hue: 270,
    chars: ["gandhari", "dhritarashtra", "krishna", "yudhishthira", "kunti", "vyasa", "bhima"],
    quick: "The women of Hastinapura walk to the battlefield to find their dead. Gandhari, who has bound her eyes for a lifetime, removes the cloth and sees the field. She blames Krishna and curses his line to perish. Dhritarashtra crushes an iron statue of Bhima in rage; Krishna had foreseen it. Kunti reveals that Karna was her eldest son, and Yudhishthira curses all women to be unable to keep secrets.",
    epic: [
      "This is the quietest book. It begins in a palace and ends at a funeral. Gandhari, who tied a cloth over her eyes the day she married a blind king, walks onto the field of Kurukshetra, and every woman in Hastinapura walks with her. The grief is the main event.",
      "Vyasa grants her a moment of divine sight, and she sees it all: her hundred sons, the broken chariots, the vultures. She turns on Krishna. You had power to stop it, she says, and you let it happen. May your own people die as mine have, in thirty-six years, without a friend. Krishna accepts it with a smile that is not a smile.",
      "Dhritarashtra, embracing the Pandavas, is asked to embrace Bhima. Krishna pushes an iron statue forward in his place, and the king crushes it to powder in rage. Then he weeps and admits his shame. Krishna says he had known. The old king's hands shake as he is told that his son would have died a different way.",
      "On the bank of the Ganga, as the funeral fires are lit, Kunti asks Yudhishthira to offer water also to Karna. 'He was your elder brother.' The king's face breaks. He turns to his mother and says what he has to. The curse he lays on all women has more grief than anger in it.",
    ],
    moment: { title: "Gandhari's Curse", text: "A queen who blinded herself out of love uncovers her eyes, and what she sees changes the fate of a god's own people." },
    dharma: "Is it possible to grieve and still be fair?",
    scholar: "Gandhari's curse of Krishna is textual; its fulfilment is told in the Mausala Parva. The Stri Parva is often cited in feminist readings of the epic.",
  },
  {
    id: "shanti", n: 12, name: "Shanti Parva", dev: "शान्ति पर्व", hi: "शान्ति पर्व", te: "శాంతి పర్వము", title: "The Book of Peace", img: "arrows", place: "kurukshetra", time: "After the coronation", hue: 215,
    chars: ["yudhishthira", "bhishma", "krishna", "vyasa", "draupadi"],
    quick: "Yudhishthira is crowned but is consumed by guilt and wishes to renounce. His brothers, Draupadi, Vyasa and Krishna argue with him. Finally they take him to Bhishma, who lies on the bed of arrows, to learn the duties of a king, of all four varnas and the paths to liberation. It is the longest book of the epic, a treatise on statecraft and dharma spoken by a dying grandsire.",
    epic: [
      "He has won, and he cannot stand it. Yudhishthira sits on the throne of Hastinapura like a man at a funeral, certain that the earth he has inherited is paid for with relatives. He wants to go to the forest. His brothers argue; Arjuna tells him that a king who renounces is a king who abandons. Draupadi, with five children lost, tells him to rule.",
      "In the end it is Krishna who takes him to the field, where Bhishma is still alive, waiting for the sun to turn. The grandsire's body is a cradle of arrows. His mind is clear as a polished stone. He speaks to Yudhishthira for days.",
      "He speaks of how a king should live, of taxes and spies, of the rule of law and the dangers of anarchy, of the difference between dharma written and dharma felt. He tells stories. He admits that dharma is subtle, that there are times when the right path is the one that seems wrong.",
      "It is the epic's longest book and its quietest argument: that a good ruler's first duty is not to be good, but to keep others safe enough to try.",
    ],
    moment: { title: "The Arrow-Bed Lesson", text: "A dying man teaches the winner how to rule. Neither of them believes the victory was clean." },
    dharma: "Is a king's duty to be righteous, or to make righteousness possible?",
    scholar: "The Shanti and Anushasana together form the Bhishma-didactic block (some 20,000 verses), considered by many scholars to be a later didactic addition to the war epic.",
  },
  {
    id: "anushasana", n: 13, name: "Anushasana Parva", dev: "अनुशासन पर्व", hi: "अनुशासन पर्व", te: "అనుశాసన పర్వము", title: "The Book of Instruction", img: "arrows", place: "kurukshetra", time: "Fifty-eight nights on the arrow-bed", hue: 200,
    chars: ["bhishma", "yudhishthira", "krishna", "vyasa"],
    quick: "Bhishma continues to teach through the winter: on charity, on the duties of householders, on the greatness of cows and Brahmins, on women, on the thousand names of Vishnu. When the sun turns north on the auspicious day, Bhishma, surrounded by the Pandavas and Vyasa, gives up his life by his own will.",
    epic: [
      "Fifty-eight nights. That is how long Bhishma lies on his bed of arrows. Each morning Yudhishthira comes, and each day the old man answers.",
      "His answers range wide: what is the best gift? How should one treat a guest? What do we owe our ancestors? What is the relation between fate and effort? He tells of the great, and of cows, and of a tiger who learned its own cruelty.",
      "On the day the sun turns north, he asks Krishna for leave, and the god, who has accompanied him in an odd way throughout, gives it. Bhishma, who could not choose his birth or his oath, chooses his hour. Silvery, still, he lets go.",
      "The funeral is held on the Ganga, and his mother Ganga rises from the water, grief-stricken. She who once let him go says she cannot let him go again.",
    ],
    moment: { title: "The Sun Turns North", text: "After fifty-eight nights, a man who gave up every wish finally takes the only one he kept: the time of his own death." },
    dharma: "What is left to teach when you've given up everything you could be?",
    scholar: "The Vishnu Sahasranama appears in this parva. The Anushasana is the least narrative of the books and many scholars see it as a legal and moral compendium appended later.",
  },
  {
    id: "ashvamedhika", n: 14, name: "Ashvamedhika Parva", dev: "आश्वमेधिक पर्व", hi: "आश्वमेधिक पर्व", te: "ఆశ్వమేధిక పర్వము", title: "The Book of the Horse Sacrifice", img: "hastinapura", place: "hastinapura", time: "Years after the war", hue: 48,
    chars: ["yudhishthira", "arjuna", "babruvahana", "parikshit", "krishna", "uttara", "vyasa"],
    quick: "Parikshit, Abhimanyu's son, is stillborn after Ashwatthama's weapon strikes Uttara, and Krishna revives him. To cleanse the sin of war, Yudhishthira performs the Ashvamedha. Arjuna follows the horse across the land and fights his own son Babruvahana, who kills him; Ulupi revives him. The sacrifice is completed with great generosity.",
    epic: [
      "The throne is stable, but there is a hole in it. The only grandchild of the line is born dead, killed in the womb by Ashwatthama's last weapon. Uttara collapses. Krishna enters the birthing room, and the infant stirs. Parikshit, the last of the Kurus, lives.",
      "To cleanse the house of its bloodshed, Vyasa suggests the great horse sacrifice. A horse is released to wander for a year; whichever lands it enters must submit or fight. Arjuna follows it.",
      "In Manipura, he meets a young man who will not submit: his son Babruvahana, whose mother, Chitrangada, he had left behind. Arjuna, delighted at first, then irritated, provokes the boy to battle. The son's arrow strikes true. Arjuna falls. Chitrangada arrives, desolate, and Ulupi, the serpent princess who is also his wife, brings him back with a jewel.",
      "The horse returns. The sacrifice is completed in a feast of gifts so large it is said that no one in the kingdom left poor. Yudhishthira is, finally, a king.",
    ],
    moment: { title: "A Child Revived", text: "In the ashes of the war, the one child who survives is brought back to life, and the line goes on." },
    dharma: "Can ritual repair what war has broken?",
    scholar: "The Babruvahana episode is told in the critical edition with the Ulupi revival; the mongoose episode at the end is a famous comment on the worth of small gifts versus great sacrifices.",
  },
  {
    id: "ashramavasika", n: 15, name: "Ashramavasika Parva", dev: "आश्रमवासिक पर्व", hi: "आश्रमवासिक पर्व", te: "ఆశ్రమవాసిక పర్వము", title: "The Book of the Hermitage", img: "forest", place: "himalaya", time: "About 15 years after the war", hue: 120,
    chars: ["dhritarashtra", "gandhari", "kunti", "vidura", "sanjaya", "yudhishthira", "vyasa"],
    quick: "For fifteen years Dhritarashtra lives in Hastinapura as Yudhishthira's guest, but Bhima cannot hide his bitterness. The old king, with Gandhari, Kunti, Vidura and Sanjaya, withdraws to the forest. Vyasa, by his powers, shows them their dead for one night. Vidura leaves his body. In a forest fire the old king, his queen and Kunti are consumed; Sanjaya leaves for the Himalayas.",
    epic: [
      "The old king stays on in the palace as an honored guest, and for fifteen years the Pandavas defer to him in everything. But there are things you cannot defer. Bhima's jibes grow. Dhritarashtra eats less. One day he announces that it is time to go.",
      "They go on foot: the blind king and his blind-by-choice queen, Kunti who chose to follow them, Vidura, Sanjaya. Yudhishthira walks with them as far as he is allowed. At the edge of the forest, Kunti turns back to give her sons a final glance, and walks on.",
      "In the forest, Vyasa visits. He asks them what they want, and Gandhari asks to see her sons. By evening, on the river, the dead rise out of the water, all of them, and for one night they speak and embrace. By morning they are gone. Yudhishthira and the others return home, lighter and sadder.",
      "Vidura, the wise, sets his body down at a tree. The old king, the queen, and Kunti die in a forest fire while meditating. Sanjaya goes north. A whole generation exits quietly, without any ceremony but their own.",
    ],
    moment: { title: "The Night of the Returned", text: "For one night, the dead of Kurukshetra rise from the Ganga and walk among the living. By morning, all of them are gone again." },
    dharma: "How does one stay in a house that you hold responsible for your grief?",
    scholar: "The reunion scene is regarded by many readers as the most moving episode of the epic. The Ashramavasika is brief and quiet and often omitted in popular retellings.",
  },
  {
    id: "mausala", n: 16, name: "Mausala Parva", dev: "मौसल पर्व", hi: "मौसल पर्व", te: "మౌసల పర్వము", title: "The Book of the Clubs", img: "dwarka", place: "dwarka", time: "36 years after the war", hue: 190,
    chars: ["krishna", "balarama", "arjuna", "satyaki", "kritavarma", "samba", "vyasa"],
    quick: "Thirty-six years after the war, ill omens cover Dwarka. A cursed iron club, ground to powder, grows into reeds, and at a festival the Yadavas, drunk, turn on each other and kill each other with them. Balarama leaves his body; Krishna sits under a tree and is struck in the foot by a hunter's arrow. Arjuna arrives to find Dwarka empty and the sea rising.",
    epic: [
      "Omens come to Dwarka in the thirty-sixth year: strange winds, a sky of birds that do not sing, meals that spoil on the plate. The Yadavas, a rich and proud people, no longer know what it is to be afraid. A group of them, as a joke, dress young Samba as a pregnant woman and take him to visit some sages. The sages see through it and curse him to give birth to an iron club that will destroy the clan.",
      "The club is ground to powder and thrown into the sea, but the powder grows into reeds along the shore. At a festival of drinking, an old quarrel flares, and one man plucks a reed, and it turns into an iron club in his hand. Within a day, the sons and grandsons of the Yadavas have killed one another. Gandhari's curse is complete.",
      "Balarama sits down in meditation and a great white serpent leaves his mouth. Krishna sits beneath a tree, one foot in his lap, and a hunter, mistaking it for a deer, looses an arrow. When the hunter falls at his feet, Krishna tells him there is nothing to forgive.",
      "Arjuna comes to take the survivors to safety. The sea is rising. Dwarka is going under. The bow that had never failed him fails him now, and he cannot protect even the women of Krishna's house.",
    ],
    moment: { title: "The Fall of Dwarka", text: "The city of a god sinks into the sea, and Arjuna's Gandiva will not answer."},
    dharma: "What does it mean when even the divine is not exempt from endings?",
    scholar: "Marine archaeology off Dwarka (Gujarat) has found submerged structures, dated by different scholars across a wide range; any link to the epic's Dwarka is debated and should be treated as an open question, not as proof.",
  },
  {
    id: "mahaprasthanika", n: 17, name: "Mahaprasthanika Parva", dev: "महाप्रस्थानिक पर्व", hi: "महाप्रस्थानिक पर्व", te: "మహాప్రస్థానిక పర్వము", title: "The Book of the Great Journey", img: "hero", place: "himalaya", time: "The final walk", hue: 205,
    chars: ["yudhishthira", "draupadi", "bhima", "arjuna", "nakula", "sahadeva", "parikshit", "indra"],
    quick: "Yudhishthira crowns Parikshit and sets off with his brothers, Draupadi and a dog toward the Himalayas. One by one they fall: Draupadi, Sahadeva, Nakula, Arjuna, Bhima. Yudhishthira keeps walking, and the dog stays beside him. When Indra arrives with a chariot, Yudhishthira refuses to enter heaven without the dog.",
    epic: [
      "They leave behind their kingdom as though it were a coat. Yudhishthira hands the crown to Parikshit. The five brothers and Draupadi, in simple bark clothes, walk north, and a dog joins them on the way. They cross the plains and the desert and see Dwarka drowned.",
      "On the slopes of Meru, Draupadi stumbles. Yudhishthira does not look back. Bhima asks why she fell first, and Yudhishthira says it was her partiality for Arjuna. Sahadeva falls: pride in his wisdom. Nakula: pride in his beauty. Arjuna: pride in his skill. Bhima: gluttony and boasting. Each, in his own way, was a little less than he thought.",
      "Yudhishthira walks on, and the dog follows. Indra's golden chariot descends, inviting him into heaven. He asks about his brothers. 'They are there already.' But the dog? 'There is no place for dogs in heaven.' Then there is no place for me, Yudhishthira says. The dog turns out to be Dharma.",
      "It is the last great choice of the epic, and the only one that costs him nothing and everything.",
    ],
    moment: { title: "The Dog at the Gate", text: "A man at the threshold of heaven refuses to enter without a stray dog that has been loyal to him." },
    dharma: "Is any reward worth abandoning a loyal friend?",
    scholar: "The dog-Dharma episode is textual and widely commented on. The interpretations of why each Pandava falls are those of the text but their moral weighting is debated.",
  },
  {
    id: "svargarohana", n: 18, name: "Svargarohana Parva", dev: "स्वर्गारोहण पर्व", hi: "स्वर्गारोहण पर्व", te: "స్వర్గారోహణ పర్వము", title: "The Book of the Ascent", img: "gita", place: "himalaya", time: "Beyond time", hue: 48,
    chars: ["yudhishthira", "duryodhana", "karna", "draupadi", "indra", "krishna"],
    quick: "In heaven Yudhishthira finds Duryodhana enthroned and his brothers in hell, or so it seems. He asks to join them. A vision shows that the hell was illusion, a final test. The Pandavas are reunited, the old enmities melt, and the epic ends with Vyasa's reminder: dharma is the only refuge.",
    epic: [
      "Heaven is not what he expected. The first person he sees is Duryodhana, radiant on a golden throne. 'Why him?' he asks, and the gods tell him: he died on the battlefield, as a kshatriya should.",
      "He asks about his brothers, and is led down a dark road through the realm of the damned. Screams. A smell. A voice: stay, you ease our pain. He stays. Gods arrive and say it was all an illusion, the last trial of the road. Indra explains that every king must see hell once.",
      "He bathes in the Ganga of heaven and sheds his body. When he looks again, the old fights have gone. Karna sits among the Pandavas, Draupadi shines as a goddess, and Krishna is again the god he always was.",
      "The tale ends with Vyasa speaking to us directly: that he raised his arms and no one listened, that wealth and desire come from dharma, so why not follow it?",
    ],
    moment: { title: "The Last Test", text: "The man who refused heaven without a dog is asked one final time whether he will leave the damned who ask him to stay." },
    dharma: "If the story ends in reconciliation, does that change what the war meant?",
    scholar: "Some scholars read the ascent as a later, consoling addition that softens the tragedy; others as the epic's deepest statement that all wars are, finally, illusions of identity.",
  },
  {
    id: "epilogue", n: 19, name: "Epilogue", dev: "उपसंहार", hi: "उपसंहार", te: "ఉపసంహారము", title: "What Remains", img: "hero", place: "kurukshetra", time: "Now", hue: 24,
    chars: ["vyasa", "krishna", "arjuna", "yudhishthira", "karna", "draupadi"],
    quick: "The epic does not resolve its tensions; it makes room for them. Every character you admired did something you cannot defend, and every character you condemned did something you must understand. That is why people still return to it: not to be told what to think, but to practise thinking where the right answer is uncertain.",
    epic: [
      "Close the book and look at what you are carrying. Not a list of victors. Not a moral. You carry a handful of faces: a girl at the edge of a river with a basket; a boy who learned the wheel; a woman asking a question in a silent hall; an old man sinking into a bed of arrows; a king and a dog.",
      "The epic is eight times longer than the Iliad and Odyssey combined, and it never settles. It tells you that dharma is subtle, that vows can be both noble and ruinous, that victory is a kind of grief, that the cleverest argument can be used for either side.",
      "It did not end with the last verse. Its characters have been sung in villages, painted on walls, carved in stone, and argued about for three thousand years. Every era leaves a different one standing in the light.",
      "Vyasa said that what is here is found elsewhere, and what is not here is found nowhere. Perhaps the point is not completeness. Perhaps the point is that you will come back. The conch is silent now. Go gently.",
    ],
    moment: { title: "The Conch Falls Silent", text: "The battle has ended; the question has not." },
    dharma: "What will you carry from the epic into the rooms where you must decide?",
    scholar: "The Mahabharata has been translated and retold in hundreds of regional versions. This site follows the BORI critical edition as its backbone and labels later and regional additions.",
  },
];

export const PARVAS: Parva[] = PARVA_BASE.map((parva) => ({
  ...parva,
  epic: [...parva.epic, ...(NARRATION_EXPANSIONS[parva.id] ?? [])],
}));

export const getParva = (id: string) => PARVAS.find((p) => p.id === id);
