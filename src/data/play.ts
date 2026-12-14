export interface Dilemma {
  id: string; title: string; setup: string; options: { label: string; note: string }[]; actual: string; views: { who: string; text: string }[]; parva: string;
}
export const DILEMMAS: Dilemma[] = [
  { id: "karna-kunti", title: "Kunti's Offer", parva: "udyoga", setup: "You are Karna. On the eve of war, the woman who abandoned you tells you that you are the eldest Pandava and offers you a throne. Duryodhana, who made you a king, is waiting in his camp.",
    options: [{ label: "Accept: join your brothers", note: "You would be heir to the throne, but you would leave the friend who gave you dignity." }, { label: "Refuse: stay with Duryodhana", note: "You honor your debt, but you will face your brothers on the field." }, { label: "Stay silent: keep it secret", note: "You keep your options open, but break no trust." }],
    actual: "Karna refused. He told Kunti that he would fight Arjuna, but promised not to kill her other four sons.",
    views: [{ who: "Krishna", text: "In the text, Krishna makes the same offer, and Karna refuses with grace." }, { who: "Karna", text: "He says that those who ridiculed him as a charioteer's son are the ones who now would crown him, and that he will not turn on the man who stood by him." }, { who: "Modern reader", text: "Many read this as the epic's central study of loyalty against justice." }] },
  { id: "arjuna-collapse", title: "Arjuna's Collapse", parva: "bhishma", setup: "You are Arjuna. Your chariot stands between the armies. Across from you are your grandfather, your teachers and cousins. Your hands shake.",
    options: [{ label: "Lay down the bow", note: "You avoid killing family, but leave your army and your brothers to be killed." }, { label: "Fight without thinking", note: "You act, but numb." }, { label: "Ask for guidance", note: "You admit you do not know, and ask someone who might." }],
    actual: "Arjuna dropped his bow and asked Krishna for guidance. The Gita follows. In the end, he fought.",
    views: [{ who: "Krishna", text: "Act as duty requires, without clinging to the result." }, { who: "Commentators", text: "Shankara reads the Gita as a call to knowledge; Ramanuja to devotion; Gandhi read it as a call to non-violent action, which many other readers dispute." }] },
  { id: "dice", title: "The Dice Game", parva: "sabha", setup: "You are Yudhishthira. Challenged to a game of dice by Duryodhana, you know you are not a good player and that Shakuni is a master. A king should not refuse a challenge.",
    options: [{ label: "Accept the challenge", note: "You honor a king's code, and risk everything." }, { label: "Decline politely", note: "You avoid a rigged game, but risk war or insult." }, { label: "Accept but set limits", note: "A sensible plan: but the dice do not honor limits." }],
    actual: "Yudhishthira accepted and lost everything, including his brothers and his wife.",
    views: [{ who: "Vidura", text: "He warned the king against the game as the root of quarrel." }, { who: "Draupadi", text: "She asked whether a man who had lost himself could stake her." }, { who: "Scholars", text: "The game raises questions about addiction, honor codes, and the abuse of rules." }] },
  { id: "bhishma-vow", title: "The Fisherman's Condition", parva: "adi", setup: "You are Devavrata, heir to the Kuru throne. Your father is miserable with love for a fisherman's daughter, whose father wants her son to be king.",
    options: [{ label: "Give up the throne", note: "You make your father happy, but your descendants may fight over it." }, { label: "Refuse", note: "You protect your claim and the stability of the line, but your father stays unhappy." }, { label: "Give up the throne and marriage", note: "You remove all doubt, at an immense personal cost." }],
    actual: "Devavrata gave up both the throne and marriage, and became Bhishma.",
    views: [{ who: "The gods", text: "They rained flowers and called him Bhishma." }, { who: "Critics", text: "Many readers argue that the vow made the later succession crises worse." }] },
  { id: "ekalavya", title: "Drona and Ekalavya", parva: "adi", setup: "You are Drona. You have promised Arjuna that he will be the best archer in the world. A tribal boy, who learned from your image, has surpassed him.",
    options: [{ label: "Honor your promise to Arjuna", note: "You keep your word, but at the cost of an innocent boy." }, { label: "Praise the boy", note: "You honor merit, but break a promise to your best student." }, { label: "Take him as a student", note: "You cross boundaries of the time." }],
    actual: "Drona asked Ekalavya for his right thumb as dakshina. Ekalavya gave it without hesitation.",
    views: [{ who: "Many modern readers", text: "A story of caste exclusion and exploitation of devotion." }, { who: "Traditional commentators", text: "Often read it as an example of the teacher's authority, a reading that many now question." }] },
];

export interface Vantage { id: string; title: string; views: { who: string; tone: string; text: string }[]; }
export const VANTAGES: Vantage[] = [
  { id: "dice", title: "The Dice Game", views: [
    { who: "Draupadi", tone: "Clear, burning", text: "I was in my chamber, alone in a heavy hour, when they dragged me out. I looked at each elder in turn. They looked at their hands. I asked my question once, and I did not ask it for myself." },
    { who: "Duryodhana", tone: "Bitter, urgent", text: "They had everything. We had the leftovers of a blind man's kingdom. I did not break the rules; I used them. Every man in that hall had the same rules, and not one of them stopped me." },
    { who: "Vidura", tone: "Grave, weary", text: "I said what I always said. They heard me as one hears wind. A hall can be full of wise men and still be foolish, if no one is willing to be the first to stand." },
    { who: "Karna", tone: "Hard, hurt", text: "I had been laughed at at her swayamvara, and I let that old hurt speak. I said a thing no man should say. I have not forgotten it. It cost me more than I knew." },
    { who: "Krishna", tone: "Distant, steady", text: "I was far away when it happened. In the text I do not appear in the hall. What I learned later is that the world had already begun to answer." },
  ] },
  { id: "day1", title: "The First Day of War", views: [
    { who: "Arjuna", tone: "Shaken", text: "I came to fight and found my teachers. The Gandiva was heavy as a mountain. Krishna spoke, and by the time he stopped, the sun had moved." },
    { who: "Bhishma", tone: "Calm, sorrowful", text: "I fought as I had promised: without hatred, without hope. My duty was clear. My heart was not." },
    { who: "Duryodhana", tone: "Eager", text: "It was done. After years of waiting, the field was a mirror and I could see who I was. I told myself I felt no fear." },
    { who: "Sanjaya", tone: "Neutral, exact", text: "I told the king what I saw: the conches, the dust, the shouting, the first fall. I did not soften a word. It was not my place to." },
  ] },
];

export interface Quiz { q: string; options: string[]; a: number; why: string; parva: string; }
export const QUIZ: Quiz[] = [
  { q: "Who was the eldest Pandava?", options: ["Bhima", "Yudhishthira", "Arjuna", "Karna"], a: 1, why: "Yudhishthira was the eldest of the five sons of Pandu (Karna was Kunti's firstborn but not a Pandava).", parva: "adi" },
  { q: "What name did Devavrata earn by his vow?", options: ["Bhishma", "Parthiva", "Gangeya", "Pitamaha"], a: 0, why: "'Bhishma' means 'the terrible', for the terrible vow he took.", parva: "adi" },
  { q: "Who built the Maya Sabha?", options: ["Vishvakarma", "Maya Danava", "Vyasa", "Krishna"], a: 1, why: "Maya Danava, spared from the burning of Khandava, built it in gratitude.", parva: "sabha" },
  { q: "In which year of exile did the Pandavas live in disguise?", options: ["Eleventh", "Twelfth", "Thirteenth", "Fourteenth"], a: 2, why: "They lived hidden for the thirteenth year in Virata's court.", parva: "virata" },
  { q: "What did Krishna ask for as the price of peace?", options: ["Half the kingdom", "Five villages", "Indraprastha", "Dwarka"], a: 1, why: "Five villages. Duryodhana refused even a needle's point of land.", parva: "udyoga" },
  { q: "Who narrated the war to Dhritarashtra?", options: ["Vidura", "Vyasa", "Sanjaya", "Kripa"], a: 2, why: "Sanjaya, granted divine sight by Vyasa.", parva: "bhishma" },
  { q: "Who stood before Arjuna on Day 10 so that Bhishma would not fight?", options: ["Shikhandi", "Satyaki", "Drupada", "Ghatotkacha"], a: 0, why: "Shikhandi, who was born female.", parva: "bhishma" },
  { q: "Which formation trapped Abhimanyu?", options: ["Garuda", "Chakravyuha", "Krauncha", "Suchi"], a: 1, why: "The Chakravyuha, a spiralling wheel formation.", parva: "drona" },
  { q: "What weapon did Karna use against Ghatotkacha?", options: ["Brahmastra", "Vasavi Shakti", "Gandiva", "Narayanastra"], a: 1, why: "The Vasavi Shakti, which he had saved for Arjuna.", parva: "drona" },
  { q: "Who killed Drona?", options: ["Arjuna", "Bhima", "Dhrishtadyumna", "Satyaki"], a: 2, why: "Dhrishtadyumna beheaded him as he sat in meditation.", parva: "drona" },
  { q: "Who killed Dushasana?", options: ["Arjuna", "Bhima", "Nakula", "Sahadeva"], a: 1, why: "Bhima, fulfilling his vow, on day 16.", parva: "karna" },
  { q: "Who cursed Krishna's clan?", options: ["Gandhari", "Kunti", "Draupadi", "Satyavati"], a: 0, why: "Gandhari, after the war.", parva: "stri" },
  { q: "What did Yudhishthira refuse to enter heaven without?", options: ["His wife", "A dog", "His crown", "His brothers' weapons"], a: 1, why: "A stray dog, who was Dharma in disguise.", parva: "mahaprasthanika" },
  { q: "Who was the commander on day 18 for the Kauravas?", options: ["Shalya", "Ashwatthama", "Karna", "Drona"], a: 0, why: "Shalya, killed by Yudhishthira.", parva: "shalya" },
  { q: "Where was Krishna struck by an arrow?", options: ["Hastinapura", "Prabhasa", "Mathura", "Kurukshetra"], a: 1, why: "Near Prabhasa on the Gujarat coast, by the hunter Jara.", parva: "mausala" },
];

export const PERSONA_Q = [
  { q: "A friend is accused of wrongdoing. You…", o: [["Stand by them", "karna"], ["Seek the facts first", "yudhishthira"], ["Plan how to help quietly", "krishna"], ["Confront the accusers", "bhima"]] },
  { q: "You are given a task you do not believe in. You…", o: [["Do it, as it is my duty", "bhishma"], ["Ask hard questions", "arjuna"], ["Refuse and accept the cost", "draupadi"], ["Try to find a better way", "krishna"]] },
  { q: "What do you value most?", o: [["Loyalty", "karna"], ["Truth", "yudhishthira"], ["Mastery", "arjuna"], ["Justice", "draupadi"]] },
  { q: "In a crisis, others see you as…", o: [["The strong one", "bhima"], ["The calm one", "yudhishthira"], ["The clever one", "krishna"], ["The steady one", "bhishma"]] },
  { q: "When you fail, you…", o: [["Work harder", "arjuna"], ["Blame myself", "yudhishthira"], ["Get angry", "bhima"], ["Learn and move on", "krishna"]] },
  { q: "Your greatest fear is…", o: [["Being overlooked", "karna"], ["Being unjust", "yudhishthira"], ["Failing my people", "bhishma"], ["Being silenced", "draupadi"]] },
];

export const GITA = [
  ["Arjuna's Despair", "Arjuna's collapse as he sees his kin across the field.", "Doubt is not weakness, but the beginning of inquiry.", "When have you stopped, looking at a task, and asked: is this right?"],
  ["The Yoga of Knowledge (Sankhya)", "The self is imperishable; the body is not.", "'You grieve for those who should not be grieved for.' (Paraphrase)", "What in you endures change?"],
  ["The Yoga of Action (Karma)", "Act without clinging to results.", "'To action alone you have a right, never to its fruits.' (Paraphrase)", "Can you do your best without needing the outcome?"],
  ["Knowledge and Renunciation of Action", "Action as sacrifice; the teacher-student lineage.", "Even in action there can be freedom.", "What can you offer rather than take?"],
  ["Renunciation", "Renunciation and action are two paths to the same place.", "The wise see them as one.", "Where do you confuse withdrawal with wisdom?"],
  ["The Yoga of Meditation", "Discipline of mind and the steady lamp.", "The mind is restless, but can be trained.", "What does your quiet look like?"],
  ["Knowledge and Realisation", "The divine and its manifestation in nature.", "Among thousands, scarcely one seeks.", "What are you seeking?"],
  ["The Imperishable Absolute", "What happens at death; the final thought.", "Remember me, and fight.", "What thought will you carry?"],
  ["The Royal Secret", "Devotion in its simplest form: a leaf, a flower, water.", "Whatever you offer with love, I accept.", "What small act carries your devotion?"],
  ["Divine Glories", "How the divine shows in every excellence.", "Of cleansers I am the wind; of warriors Rama.", "Where do you see greatness?"],
  ["The Cosmic Form", "Arjuna sees the Vishvarupa and is overwhelmed.", "Time I am, destroyer of worlds.", "How do you hold the vast and the personal at once?"],
  ["The Yoga of Devotion", "Who is dear to the divine: the friendly, the compassionate, the steady.", "One who hates no being and is friendly.", "Whose steadiness do you admire?"],
  ["Field and Knower of the Field", "The body as field; the self as its knower.", "Knowing the field is knowing yourself.", "Who is the watcher in you?"],
  ["The Three Gunas", "Goodness, passion and inertia shape all action.", "The wise rise above all three.", "Which guna rules your day?"],
  ["The Supreme Person", "The cosmic tree with roots above.", "Cut it with the axe of detachment.", "What can you let go of?"],
  ["Divine and Demonic Natures", "Fearlessness, truthfulness and compassion versus arrogance and anger.", "Three gates to hell: desire, anger, greed.", "Which gate do you pass most often?"],
  ["Three Kinds of Faith", "Food, worship, giving and austerity by gunas.", "A person is made of their faith.", "What is yours made of?"],
  ["Liberation through Renunciation", "The summary: surrender and act.", "'Abandon all duties and take refuge in me alone; do not grieve.' (Paraphrase)", "What would it mean to act without fear?"],
] as const;
