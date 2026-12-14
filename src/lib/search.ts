import { CHARACTERS } from "@/data/characters";
import { PARVAS } from "@/data/parvas";
import { PLACES, WEAPONS, WAR, LIFE } from "@/data/world";

export interface Doc { id: string; type: "Character" | "Chapter" | "Place" | "Weapon" | "War day" | "Life"; title: string; sub: string; href: string; text: string; aliases: string }

export const DOCS: Doc[] = [
  ...CHARACTERS.map((c): Doc => ({
    id: "c:" + c.id, type: "Character", title: c.name, sub: c.epithets.slice(0, 2).join(", ") || c.faction, href: `/characters/${c.id}`,
    text: [c.summary, c.role, c.birth, c.death, c.legacy, c.dharma, c.trait, ...(c.events ?? []).map((e) => e.title + " " + e.text)].join(" "),
    aliases: [c.dev, c.iast, c.hi, c.te, ...c.epithets].join(" "),
  })),
  ...PARVAS.map((p): Doc => ({
    id: "p:" + p.id, type: "Chapter", title: `${p.n ? p.n + ". " : ""}${p.name}: ${p.title}`, sub: p.time, href: `/story/${p.id}`,
    text: [p.quick, ...p.epic, p.moment.title, p.moment.text, p.dharma, p.scholar].join(" "), aliases: [p.dev, p.hi, p.te].join(" "),
  })),
  ...PLACES.map((p): Doc => ({ id: "pl:" + p.id, type: "Place", title: p.name, sub: p.kind, href: `/places/${p.id}`, text: [p.story, p.layers.epic, p.layers.archaeology, p.layers.modern].join(" "), aliases: p.dev })),
  ...WEAPONS.map((w): Doc => ({ id: "w:" + w.id, type: "Weapon", title: w.name, sub: `${w.type} of ${w.owner}`, href: `/armory?w=${w.id}`, text: [w.origin, w.power, w.rules, w.scenes].join(" "), aliases: w.dev })),
  ...WAR.map((d): Doc => ({ id: "d:" + d.day, type: "War day", title: `Day ${d.day} at Kurukshetra`, sub: `Commander: ${d.kaurava}`, href: `/war?day=${d.day}`, text: [d.events, d.turning, d.deaths.join(" ")].join(" "), aliases: "" })),
  ...LIFE.map((l): Doc => ({ id: "l:" + l.id, type: "Life", title: l.title, sub: "Ancient Life", href: `/life/${l.id}`, text: [l.intro, ...l.facts].join(" "), aliases: "" })),
];

const STOP = new Set("a an the of in on at to for and or is was were are be been did do does why how what who when where which whom with from by as that this it his her their its he she they them about tell me explain story into after before".split(" "));
const tok = (s: string) => s.toLowerCase().normalize("NFC").split(/[^\p{L}\p{N}]+/u).filter((t) => t.length > 1 && !STOP.has(t));

export function search(q: string, limit = 12): Doc[] {
  const t = tok(q);
  if (!t.length) return [];
  return DOCS.map((d) => {
    const title = d.title.toLowerCase(), al = d.aliases.toLowerCase(), tx = d.text.toLowerCase();
    let s = 0;
    for (const w of t) {
      if (title.includes(w)) s += title.startsWith(w) ? 12 : 8;
      if (al.includes(w)) s += 8;
      if (tx.includes(w)) s += 1.5;
    }
    return { d, s };
  }).filter((x) => x.s > 0).sort((a, b) => b.s - a.s).slice(0, limit).map((x) => x.d);
}

/* ───── Ask Sanjaya: retrieval over the site's own dataset. No generative model, so answers can't drift from the data. ───── */
export type Mode = "story" | "simple" | "scholar";
export interface Answer { text: string; cites: { title: string; href: string }[]; found: boolean }

const firstSentences = (s: string, n: number) => (s.match(/[^.!?]+[.!?]+/g) ?? [s]).slice(0, n).join(" ").trim();
const best = (text: string, words: string[]) => {
  const sents = text.match(/[^.!?]+[.!?]+/g) ?? [text];
  return sents.map((s) => ({ s, k: words.reduce((a, w) => a + (s.toLowerCase().includes(w) ? 1 : 0), 0) })).sort((a, b) => b.k - a.k)[0]?.s.trim() ?? "";
};

const rate: number[] = [];
export function askSanjaya(raw: string, mode: Mode): Answer {
  // Rate limit: 8 questions / minute (client-side).
  const now = Date.now();
  while (rate.length && now - rate[0] > 60000) rate.shift();
  if (rate.length >= 8) return { text: "Sanjaya needs a breath. Please wait a little before asking again.", cites: [], found: true };
  rate.push(now);
  // Input is treated strictly as data: stripped and length-limited; never evaluated or rendered as HTML.
  const q = raw.replace(/[<>`{}$]/g, " ").slice(0, 240);
  const words = tok(q);
  const hits = search(q, 4).filter((d) => d.type !== "War day" || /day|war|died|killed|fell/i.test(q));
  if (!words.length || !hits.length) {
    return { text: "I looked through everything this site holds and found nothing that answers this. I would rather say so than guess. Try naming a person, a place, a weapon or an event.", cites: [], found: false };
  }
  const top = hits[0];
  const cites = hits.slice(0, 3).map((h) => ({ title: h.title, href: h.href }));
  const core = best(top.text, words) || firstSentences(top.text, 1);
  const more = hits[1] ? best(hits[1].text, words) : "";
  let text: string;
  if (mode === "simple") text = `${core} ${more}`.trim();
  else if (mode === "scholar") {
    const parva = PARVAS.find((p) => hits.some((h) => h.href === `/story/${p.id}`));
    text = `${core} ${more} ${parva ? "Scholar's note: " + parva.scholar : "Where the text, tradition and later retellings differ, the character and chapter pages mark each claim as Text, Tradition, Later retelling or Scholarly view."}`.trim();
  } else text = `Listen, then. ${core} ${more ? "And there is this: " + more : ""} ${top.type === "Character" ? "That is how the epic holds " + top.title + ": in the pull between duty and desire." : ""}`.trim();
  return { text, cites, found: true };
}
