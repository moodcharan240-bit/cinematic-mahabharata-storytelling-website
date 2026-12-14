import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Lang = "en" | "hi" | "te";
export type Theme = "night" | "parchment";

interface State {
  theme: Theme;
  lang: Lang;
  fontScale: number;
  contrast: boolean;
  reduceMotion: boolean;
  sound: boolean;
  volume: number;
  bookmarks: string[];
  done: string[];
  moments: { parva: string; title: string; text: string }[];
  achievements: string[];
  lastChapter: string | null;
  revealed: string[];
  quizBest: number;
  persona: string | null;
  // transient (not persisted)
  peek: string | null;
  searchOpen: boolean;
  sanjayaOpen: boolean;
  set: (p: Partial<State>) => void;
  toggleBookmark: (id: string) => void;
  markDone: (id: string) => void;
  saveMoment: (m: { parva: string; title: string; text: string }) => void;
  unlock: (a: string) => void;
  markRevealed: (id: string) => void;
}

export const useStore = create<State>()(
  persist(
    (set, get) => ({
      theme: "night", lang: "en", fontScale: 1, contrast: false, reduceMotion: false, sound: false, volume: 0.5,
      bookmarks: [], done: [], moments: [], achievements: [], lastChapter: null, revealed: [], quizBest: 0, persona: null,
      peek: null, searchOpen: false, sanjayaOpen: false,
      set: (p) => set(p),
      toggleBookmark: (id) => set({ bookmarks: get().bookmarks.includes(id) ? get().bookmarks.filter((b) => b !== id) : [...get().bookmarks, id] }),
      markDone: (id) => set({ done: get().done.includes(id) ? get().done : [...get().done, id] }),
      saveMoment: (m) => set({ moments: get().moments.some((x) => x.title === m.title) ? get().moments : [...get().moments, m] }),
      unlock: (a) => set({ achievements: get().achievements.includes(a) ? get().achievements : [...get().achievements, a] }),
      markRevealed: (id) => set({ revealed: get().revealed.includes(id) ? get().revealed : [...get().revealed, id] }),
    }),
    {
      name: "mahabharata-universe",
      partialize: (s) => ({
        theme: s.theme, lang: s.lang, fontScale: s.fontScale, contrast: s.contrast, reduceMotion: s.reduceMotion, volume: s.volume,
        bookmarks: s.bookmarks, done: s.done, moments: s.moments, achievements: s.achievements, lastChapter: s.lastChapter, quizBest: s.quizBest, persona: s.persona,
      }),
    },
  ),
);

export const ACHIEVEMENTS: Record<string, string> = {
  first: "First Steps: opened a chapter",
  conch: "Conch-Bearer: sounded the conch",
  string: "Gandiva's String: plucked the hidden bowstring",
  scholar: "Scholar: read a chapter's Scholar's Notes",
  seer: "Divine Sight: asked Sanjaya a question",
  quizzer: "Epic Mind: finished the quiz",
  pathfinder: "Pathfinder: traced a family connection",
  secret: "The Secret Page: found the hidden character",
};
