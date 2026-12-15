import { Link } from "react-router-dom";
import { CHARACTER_ART, IMAGES } from "@/data/images";
import { PARVAS } from "@/data/parvas";
import { CHAR_MAP } from "@/data/characters";
import { PageHero, Portrait, Section } from "@/components/ui";
import { ACHIEVEMENTS, useStore } from "@/lib/store";

export function Codex() {
  const s = useStore();
  const pct = Math.round((s.done.length / PARVAS.length) * 100);
  return (
    <>
      <PageHero title="Your Codex" kicker="Stored only on this device" sub="Bookmarks, chapters read, saved Moments and achievements." img="hero" />
      <Section>
        <div className="glass rounded-2xl p-6"><p className="text-xs uppercase tracking-widest text-gold">Progress</p><div className="mt-3 h-3 overflow-hidden rounded-full bg-fg/10"><div className="h-full bg-gradient-to-r from-gold to-saffron" style={{ width: `${pct}%` }} /></div><p className="mt-2 text-sm text-muted">{s.done.length} of {PARVAS.length} chapters read ({pct}%)</p>{s.lastChapter && <Link to={`/story/${s.lastChapter}`} className="mt-3 inline-block text-gold">↺ Resume reading →</Link>}</div>

        <h2 className="mt-12 text-2xl">Bookmarked characters</h2>
        {s.bookmarks.length ? <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-7">{s.bookmarks.map((id) => CHAR_MAP[id] && <Link key={id} to={`/characters/${id}`}><Portrait c={CHAR_MAP[id]} className="w-full rounded-lg" /></Link>)}</div> : <p className="mt-2 text-muted">None yet. Open a dossier and choose “Add to Codex”.</p>}

        <h2 className="mt-12 text-2xl">Saved Moments</h2>
        {s.moments.length ? <div className="mt-4 grid gap-3 sm:grid-cols-2">{s.moments.map((m) => <Link key={m.title} to={`/story/${m.parva}`} className="glass rounded-xl p-5"><h3 className="text-xl text-gold">{m.title}</h3><p className="serif text-lg">{m.text}</p></Link>)}</div> : <p className="mt-2 text-muted">Moments you save from chapters appear here.</p>}

        <h2 className="mt-12 text-2xl">Achievements</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">{Object.entries(ACHIEVEMENTS).map(([k, v]) => <li key={k} className={`rounded-xl border px-4 py-3 ${s.achievements.includes(k) ? "border-gold text-gold" : "border-line text-muted opacity-60"}`}>{s.achievements.includes(k) ? "✦" : "○"} {k === "secret" && !s.achievements.includes(k) ? "A secret awaits those who know the old code…" : v}</li>)}</ul>

        <h2 className="mt-12 text-2xl">Classroom mode</h2>
        <p className="mt-1 text-sm text-muted">A printable chapter list with summaries and a discussion question per chapter. Use your browser's Print.</p>
        <button onClick={() => window.print()} className="no-print mt-3 rounded-full bg-gold px-5 py-2 font-semibold text-[#101028]">🖨 Print classroom sheet</button>
        <ol className="mt-6 space-y-4">{PARVAS.map((p) => <li key={p.id} className="border-b border-line pb-3"><h3 className="text-lg">{p.n ? `${p.n}. ` : ""}{p.name}: {p.title}</h3><p className="serif text-lg">{p.quick}</p><p className="text-sm"><b>Discuss:</b> {p.dharma}</p></li>)}</ol>
      </Section>
    </>
  );
}

export function Credits() {
  return (
    <>
      <PageHero title="Image Credits" kicker="Licence ledger" sub="Every image, its alt text, its source and its kind." img="armory" />
      <Section>
        <p className="serif max-w-3xl text-xl">All artwork on this site was generated for this project in a single art direction (classical miniature painting meets cinematic concept art). No stills, designs or characters from film, television, games or comics were used or imitated. Character emblem portraits are generated in-browser from symbols and are not photographs or paintings of anyone. Audio is synthesised in the browser (no samples); voice narration uses your device's Speech Synthesis voices.</p>
        <div className="mt-8 overflow-x-auto"><table className="w-full min-w-[40rem] text-left text-sm"><thead className="border-b border-line text-xs uppercase tracking-widest text-gold"><tr><th className="py-2">Image</th><th>Alt text</th><th>Credit</th><th>Kind</th></tr></thead><tbody>{[...Object.entries(IMAGES), ...Object.entries(CHARACTER_ART)].map(([k, m]) => <tr key={k} className="border-b border-line/50 align-top"><td className="py-2 pr-3"><img src={m.src} alt={m.alt} className="h-14 w-24 rounded object-cover" loading="lazy" /></td><td className="pr-3">{m.alt}</td><td className="pr-3">{m.credit}</td><td>{m.kind}</td></tr>)}</tbody></table></div>
        <h2 className="mt-12 text-2xl">Other assets</h2>
        <ul className="mt-3 space-y-2 text-muted"><li>◆ Fonts: Cinzel, Cormorant Garamond, Inter, Noto Sans Devanagari / Telugu, Tiro Devanagari Hindi: SIL Open Font Licence, via Google Fonts.</li><li>◆ Ambient sound, conch, bowstring: procedurally synthesised with the Web Audio API.</li><li>◆ Text: original prose. Quotations, where any, are paraphrased; none exceed 25 words from public-domain translations.</li></ul>
      </Section>
    </>
  );
}

export function About() {
  return (
    <>
      <PageHero title="About & Method" kicker="How this was made" sub="What is text, what is tradition, and what is this site's own judgement." img="hastinapura" />
      <Section>
        <div className="serif mx-auto max-w-3xl space-y-6 text-xl leading-relaxed">
          <p><b className="text-gold">Source standard.</b> The narrative follows the BORI Critical Edition as its backbone. Details from folk tradition, Puranic additions and modern retellings are labelled <i>Tradition</i> or <i>Later retelling</i>; interpretations are labelled <i>Scholarly view</i>.</p>
          <p><b className="text-gold">Respect.</b> Sacred figures are shown with dignified emblems rather than faces. Sensitive scenes, such as the dice hall and the war, are handled through symbolism and restraint.</p>
          <p><b className="text-gold">Society and gender.</b> The epic's picture of varna and of women is described as the text depicts it, with its injustices named, not endorsed.</p>
          <p><b className="text-gold">Interpretive features.</b> Map geography, skill radars, weapon ratings, annotation markers and formation diagrams are editorial reconstructions and are marked as such.</p>
          <p><b className="text-gold">Languages.</b> Primary navigation, chapter names and short chapter summaries are available in English, Hindi and Telugu. Hindi and Telugu summaries are unreviewed drafts that need native-speaker review. Full chapter narration and most supporting-page content remain in English.</p>
          <p><b className="text-gold">Ask Sanjaya.</b> It searches this site's own text only. It does not use a generative model, and says so when it finds nothing.</p>
          <p><b className="text-gold">Privacy.</b> No analytics, no cookies. Progress is stored in your browser's local storage.</p>
        </div>
      </Section>
    </>
  );
}
