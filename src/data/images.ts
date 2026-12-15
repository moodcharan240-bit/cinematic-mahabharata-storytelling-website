import hero from "@/assets/img/kurukshetra-dusk.avif";
import hastinapura from "@/assets/img/hastinapura.avif";
import dwarka from "@/assets/img/dwarka.avif";
import gita from "@/assets/img/gita-chariot.avif";
import forest from "@/assets/img/forest-exile.avif";
import court from "@/assets/img/court.avif";
import armory from "@/assets/img/armory.avif";
import life from "@/assets/img/ancient-life.avif";
import arrows from "@/assets/img/bed-of-arrows.avif";
import war from "@/assets/img/war-armies.avif";
import karnaArt from "@/assets/img/portrait-karna.avif";
import draupadiArt from "@/assets/img/portrait-draupadi.avif";
import arjunaArt from "@/assets/img/portrait-arjuna.avif";

export type ImgKey = "hero" | "hastinapura" | "dwarka" | "gita" | "forest" | "court" | "armory" | "life" | "arrows" | "war";
export type CharacterArtKey = "karna" | "draupadi" | "arjuna";

export interface ImgMeta {
  src: string;
  alt: string;
  credit: string;
  kind: "AI-generated";
  prompt: string;
}

const suffix =
  "Classical Indian miniature painting meets cinematic concept art; mineral pigments, gold-leaf highlights, indigo/saffron/crimson palette, painterly texture, dignified, no modern elements, no text.";

export const IMAGES: Record<ImgKey, ImgMeta> = {
  hero: { src: hero, alt: "Dusk over the plain of Kurukshetra, banners on the horizon and diya lamps glowing in the foreground", credit: "AI-generated for this project", kind: "AI-generated", prompt: "Dusk over Kurukshetra, banners, diyas. " + suffix },
  hastinapura: { src: hastinapura, alt: "Hastinapura on the Ganga with a timber and stone palace, torana gate and morning mist", credit: "AI-generated for this project", kind: "AI-generated", prompt: "Hastinapura on the Ganga. " + suffix },
  dwarka: { src: dwarka, alt: "The island city of Dwarka rising from a teal sea at sunset", credit: "AI-generated for this project", kind: "AI-generated", prompt: "Dwarka at sunset. " + suffix },
  gita: { src: gita, alt: "A lone chariot with white horses standing still on a golden field between two armies, divine light descending", credit: "AI-generated for this project", kind: "AI-generated", prompt: "Chariot between the armies. " + suffix },
  forest: { src: forest, alt: "Five wanderers walking through an ancient forest beside a lotus lake at twilight", credit: "AI-generated for this project", kind: "AI-generated", prompt: "Exile in the forest. " + suffix },
  court: { src: court, alt: "A shadowed royal assembly hall with carved pillars, seated kings and a dice board lit by lamps", credit: "AI-generated for this project", kind: "AI-generated", prompt: "The court and the dice board. " + suffix },
  armory: { src: armory, alt: "Legendary weapons of the epic arranged on dark silk: a great bow, discus of light, mace, spear, conch", credit: "AI-generated for this project", kind: "AI-generated", prompt: "Divine weapons still life. " + suffix },
  life: { src: life, alt: "Daily life in an ancient riverside town: market, teacher with students, elephant and boats", credit: "AI-generated for this project", kind: "AI-generated", prompt: "Ancient riverside town. " + suffix },
  arrows: { src: arrows, alt: "A silhouetted elder reclining on a bed of arrows beneath a silver moon, fallen banners around him", credit: "AI-generated for this project", kind: "AI-generated", prompt: "The bed of arrows, non-graphic. " + suffix },
  war: { src: war, alt: "Two vast armies facing each other at dawn with chariots, elephants and arrows as silhouettes in the sky", credit: "AI-generated for this project", kind: "AI-generated", prompt: "The armies at dawn, stylised. " + suffix },
};

export const CHARACTER_ART: Record<CharacterArtKey, ImgMeta> = {
  karna: { src: karnaArt, alt: "A warrior in silhouette before a radiant sun, holding a bow above a distant battlefield", credit: "AI-generated for this project; draft character art", kind: "AI-generated", prompt: "Karna represented as a back-facing silhouette, golden armor, radiant sun, no identifiable face." },
  draupadi: { src: draupadiArt, alt: "An empty crimson throne in a palace hall with unbroken red silk flowing toward a lamp", credit: "AI-generated for this project; symbolic draft art", kind: "AI-generated", prompt: "Draupadi represented symbolically by an empty throne and unbroken red silk; no depiction of humiliation." },
  arjuna: { src: arjunaArt, alt: "A back-facing archer on a chariot between distant armies at dawn, holding a bow beneath a banner", credit: "AI-generated for this project; draft character art", kind: "AI-generated", prompt: "Arjuna as a faceless archer silhouette on his chariot at dawn, monkey banner, no visible face." },
};
