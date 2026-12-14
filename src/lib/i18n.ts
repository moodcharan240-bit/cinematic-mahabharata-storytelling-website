import { useStore, type Lang } from "./store";

const D: Record<string, Record<Lang, string>> = {
  story: { en: "Story", hi: "कथा", te: "కథ" },
  people: { en: "People", hi: "पात्र", te: "పాత్రలు" },
  map: { en: "Map", hi: "मानचित्र", te: "పటం" },
  dynasties: { en: "Dynasties", hi: "वंश", te: "వంశాలు" },
  war: { en: "War", hi: "युद्ध", te: "యుద్ధం" },
  armory: { en: "Armory", hi: "अस्त्र-शस्त्र", te: "ఆయుధాలు" },
  places: { en: "Places", hi: "स्थान", te: "ప్రదేశాలు" },
  life: { en: "Ancient Life", hi: "प्राचीन जीवन", te: "ప్రాచీన జీవితం" },
  play: { en: "Play", hi: "खेल", te: "ఆట" },
  codex: { en: "Codex", hi: "संग्रह", te: "సంగ్రహం" },
  begin: { en: "Begin the Epic", hi: "महाकाव्य आरंभ करें", te: "ఇతిహాసం ప్రారంభించండి" },
  meet: { en: "Meet the People", hi: "पात्रों से मिलें", te: "పాత్రలను కలవండి" },
  explore: { en: "Explore the World", hi: "संसार देखें", te: "ప్రపంచాన్ని చూడండి" },
  tagline: { en: "Hear the epic. Meet the people. Walk the world.", hi: "महाकाव्य सुनो। पात्रों से मिलो। संसार में चलो।", te: "ఇతిహాసం వినండి. పాత్రలను కలవండి. లోకంలో నడవండి." },
  ask: { en: "Ask Sanjaya", hi: "संजय से पूछें", te: "సంజయుని అడగండి" },
  search: { en: "Search", hi: "खोजें", te: "వెతకండి" },
};

export const useT = () => {
  const lang = useStore((s) => s.lang);
  return (k: string) => D[k]?.[lang] ?? D[k]?.en ?? k;
};
export const LANG_CODE: Record<Lang, string> = { en: "en-IN", hi: "hi-IN", te: "te-IN" };
