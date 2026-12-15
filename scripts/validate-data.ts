/* Run: npx tsx scripts/validate-data.ts   (or `npm run validate` if wired)
 * Fails (exit 1) if any reference, required field, alt text or credit is missing. */
import { CHARACTERS, CHAR_MAP } from "../src/data/characters";
import { PARVAS } from "../src/data/parvas";
import { PLACES, WEAPONS, WAR, LIFE, DNODES, DEDGES } from "../src/data/world";
import { CHARACTER_ART, IMAGES } from "../src/data/images";
import { QUICK_DRAFTS } from "../src/data/translation-drafts";
import { existsSync } from "node:fs";

const errs: string[] = [];
const need = (ok: unknown, msg: string) => { if (!ok) errs.push(msg); };

for (const c of CHARACTERS) {
  for (const f of ["name", "dev", "iast", "hi", "te", "summary", "role", "birth", "death", "legacy", "dharma", "trait"] as const) need(c[f], `character ${c.id}: missing ${f}`);
  need(!c.art || CHARACTER_ART[c.art], `character ${c.id}: unknown illustration ${c.art}`);
  (c.relations ?? []).forEach((r) => need(CHAR_MAP[r.id], `character ${c.id}: relation → unknown ${r.id}`));
  (c.events ?? []).forEach((e) => need(PARVAS.some((p) => p.id === e.parva), `character ${c.id}: event → unknown parva ${e.parva}`));
}
for (const p of PARVAS) {
  need(p.epic.length >= 3, `parva ${p.id}: epic text too short`);
  need(QUICK_DRAFTS[p.id]?.hi, `parva ${p.id}: missing Hindi summary draft`);
  need(QUICK_DRAFTS[p.id]?.te, `parva ${p.id}: missing Telugu summary draft`);
  p.chars.forEach((c) => need(CHAR_MAP[c], `parva ${p.id}: unknown character ${c}`));
  need(PLACES.some((x) => x.id === p.place), `parva ${p.id}: unknown place ${p.place}`);
  need(IMAGES[p.img], `parva ${p.id}: unknown image ${p.img}`);
}
PLACES.forEach((p) => { p.chars.forEach((c) => need(CHAR_MAP[c], `place ${p.id}: unknown character ${c}`)); need(IMAGES[p.img], `place ${p.id}: image`); });
WEAPONS.forEach((w) => need(CHAR_MAP[w.owner], `weapon ${w.id}: unknown owner ${w.owner}`));
LIFE.forEach((l) => need(IMAGES[l.img], `life ${l.id}: image`));
need(CHARACTERS.length >= 60, "characters: target at least 60 dossiers");
need(WAR.length === 18, "war: need 18 days");
need(existsSync("public/sw.js"), "PWA: missing service worker");
need(existsSync("public/manifest.webmanifest"), "PWA: missing manifest");
need(existsSync("public/icon.svg"), "PWA: missing icon");
const ids = new Set(DNODES.map((n) => n.id)); ids.add("drona");
DEDGES.forEach(([a, b]) => { need(ids.has(a), `edge: unknown node ${a}`); need(ids.has(b), `edge: unknown node ${b}`); });
Object.entries(IMAGES).forEach(([k, m]) => { need(m.alt.length > 20, `image ${k}: alt text`); need(m.credit, `image ${k}: credit`); });
Object.entries(CHARACTER_ART).forEach(([k, m]) => { need(m.alt.length > 20, `character art ${k}: alt text`); need(m.credit, `character art ${k}: credit`); });

console.log(`${CHARACTERS.length} characters, ${PARVAS.length} chapters, ${PLACES.length} places, ${WEAPONS.length} weapons, ${LIFE.length} life rooms, ${WAR.length} war days`);
if (errs.length) { console.error(errs.join("\n")); process.exit(1); }
console.log("Data valid ✔");
