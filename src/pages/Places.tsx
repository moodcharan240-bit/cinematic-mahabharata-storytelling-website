import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { IMAGES } from "@/data/images";
import { PLACES } from "@/data/world";
import { CHAR_MAP } from "@/data/characters";
import { Img, Interpretive, PageHero, Particles, Reveal, Section, Tilt } from "@/components/ui";

export function Places() {
  return (
    <>
      <PageHero title="Places & Forts" kicker={`${PLACES.length} places`} sub="Cities, forests and rivers: each one told by the text, then by the spade, then as it stands today." img="dwarka" />
      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PLACES.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.05}>
              <Tilt className="rounded-2xl"><Link to={`/places/${p.id}`} className="group relative block h-72 overflow-hidden rounded-2xl ornament"><Img k={p.img} pos={p.pos} className="absolute inset-0 h-full w-full transition duration-700 group-hover:scale-110" /><div className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent" /><div className="absolute bottom-0 p-5 text-[#f3ead7]"><p className="text-[10px] uppercase tracking-[0.3em] text-[#e0b455]">{p.kind}</p><h2 className="text-2xl">{p.name}</h2><p className="dev text-lg text-[#e0b455]">{p.dev}</p></div></Link></Tilt>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}

function BeforeAfter({ a, b, la, lb, ka, kb, filterB }: { a: string; b: string; la: string; lb: string; ka?: string; kb?: string; filterB?: string }) {
  const [v, setV] = useState(50);
  void ka; void kb;
  return (
    <div>
      <div className="relative aspect-[16/8] overflow-hidden rounded-2xl ornament">
        <img src={b} alt={lb} className="absolute inset-0 h-full w-full object-cover" style={{ filter: filterB }} />
        <div className="absolute inset-0 overflow-hidden" style={{ width: `${v}%` }}><img src={a} alt={la} className="h-full object-cover" style={{ width: `${100 / (v / 100)}%`, maxWidth: "none" }} /></div>
        <div className="absolute inset-y-0 w-0.5 bg-gold" style={{ left: `${v}%` }}><span className="absolute top-1/2 -ml-4 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-[#101028]">↔</span></div>
        <span className="absolute left-3 top-3 rounded bg-black/60 px-2 py-1 text-xs text-[#f3ead7]">{la}</span><span className="absolute right-3 top-3 rounded bg-black/60 px-2 py-1 text-xs text-[#f3ead7]">{lb}</span>
      </div>
      <input type="range" min={3} max={97} value={v} onChange={(e) => setV(+e.target.value)} className="mt-3 w-full accent-[var(--gold)]" aria-label="Before and after slider" />
    </div>
  );
}

const SUBMERGED = "grayscale(.6) hue-rotate(160deg) saturate(1.6) brightness(.55) blur(2.5px)";

export function PlacePage() {
  const { id = "" } = useParams();
  const p = PLACES.find((x) => x.id === id);
  const [night, setNight] = useState(false);
  const [layer, setLayer] = useState<"epic" | "archaeology" | "modern">("epic");
  const [hs, setHs] = useState<number | null>(null);
  if (!p) return <Section><p className="pt-32">Place not found. <Link to="/places" className="text-gold">All places</Link></p></Section>;
  const i = PLACES.findIndex((x) => x.id === p.id);
  const next = PLACES[(i + 1) % PLACES.length];
  return (
    <>
      <header className="relative h-[82vh] min-h-[520px] overflow-hidden">
        <div className="absolute inset-0 transition-[filter] duration-[1600ms]" style={{ filter: night ? "brightness(.4) saturate(.8) hue-rotate(195deg) contrast(1.15)" : "none" }}>
          <Img k={p.img} pos={p.pos} ken eager className="h-full w-full" />
        </div>
        <div className={`absolute inset-0 bg-[#050a2a] transition-opacity duration-[1600ms] ${night ? "opacity-40" : "opacity-0"}`} />
        {night && <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(1.5px 1.5px at 20% 15%, #fff, transparent), radial-gradient(1.5px 1.5px at 60% 8%, #fff, transparent), radial-gradient(1px 1px at 80% 22%, #fff, transparent), radial-gradient(1.2px 1.2px at 40% 28%, #fff, transparent), radial-gradient(1px 1px at 90% 12%, #fff, transparent)" }} />}
        <Particles count={night ? 50 : 20} color={night ? "255,210,120" : "255,230,180"} />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg/40" />
        {p.hotspots.map((h, n) => (
          <button key={h.label} onClick={() => setHs(hs === n ? null : n)} onMouseEnter={() => setHs(n)} aria-label={`Annotation: ${h.label}`} className="absolute z-10 -translate-x-1/2 -translate-y-1/2" style={{ left: `${h.x}%`, top: `${h.y * 0.9}%` }}>
            <span className="absolute inset-0 rounded-full bg-gold/60" style={{ animation: "pulse-ring 2s infinite" }} /><span className="relative flex h-7 w-7 items-center justify-center rounded-full border-2 border-gold bg-bg/80 text-xs text-gold">{n + 1}</span>
            <AnimatePresence>{hs === n && <motion.span initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="glass absolute left-1/2 top-9 w-56 -translate-x-1/2 rounded-xl p-3 text-left text-sm"><b className="block text-gold">{h.label}</b>{h.text}</motion.span>}</AnimatePresence>
          </button>
        ))}
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-5 pb-10">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">{p.kind}</p>
          <h1 className="ink gold-text text-5xl font-bold sm:text-7xl">{p.name}</h1><p className="dev text-3xl text-gold">{p.dev}</p>
          <button onClick={() => setNight((v) => !v)} aria-pressed={night} className="glass mt-5 rounded-full px-5 py-2 text-sm">{night ? "☀ Show day" : "🌙 Show night"}</button>
        </div>
      </header>
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-sm uppercase tracking-widest text-gold">What happened here</h2>
            <p className="serif mt-3 text-3xl leading-snug">{p.story}</p>
            <div className="mt-10 flex gap-1 rounded-full border border-line p-1 text-sm" role="tablist" aria-label="Time layers">
              {([["epic", "Epic (text)"], ["archaeology", "Archaeology (evidence)"], ["modern", "Modern"]] as const).map(([k, l]) => <button key={k} role="tab" aria-selected={layer === k} onClick={() => setLayer(k)} className={`flex-1 rounded-full px-3 py-2 ${layer === k ? "bg-gold text-[#101028]" : "text-muted"}`}>{l}</button>)}
            </div>
            <motion.div key={layer} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass mt-4 rounded-2xl p-6"><p className="serif text-2xl">{p.layers[layer]}</p><p className="mt-3 text-xs uppercase tracking-widest text-muted">{layer === "epic" ? "Source: the text, with literary exaggeration" : layer === "archaeology" ? "Source: excavation reports; identification with the epic is debated" : "Source: present day"}</p></motion.div>
            {layer === "archaeology" && <Interpretive>Archaeology cannot confirm or refute the epic's events. Dates are ranges, and identifying a mound with an epic city is a hypothesis.</Interpretive>}
          </div>
          <aside>
            <h2 className="text-sm uppercase tracking-widest text-gold">Connected people</h2>
            <div className="mt-3 flex flex-wrap gap-2">{p.chars.map((c) => <Link key={c} to={`/characters/${c}`} className="glass rounded-full px-4 py-2 hover:border-gold">{CHAR_MAP[c]?.name}</Link>)}</div>
            <h2 className="mt-8 text-sm uppercase tracking-widest text-gold">Annotations</h2>
            <ol className="mt-3 space-y-2 text-sm">{p.hotspots.map((h, n) => <li key={h.label}><b className="text-gold">{n + 1}. {h.label}.</b> {h.text}</li>)}</ol>
            <p className="mt-3 text-xs text-muted">Annotation markers are interpretive notes on what such a place contained; they are not pinned to details in the artwork.</p>
          </aside>
        </div>
        {(p.id === "dwarka" || p.id === "khandava" || p.id === "indraprastha") && (
          <div className="mt-14"><h2 className="mb-4 text-2xl">Before and after</h2>
            {p.id === "dwarka" ? <BeforeAfter a={IMAGES.dwarka.src} b={IMAGES.dwarka.src} la="Dwarka in glory" lb="Dwarka submerged (imagined)" filterB={SUBMERGED} />
              : <BeforeAfter a={IMAGES.forest.src} b={IMAGES.court.src} la="Khandava forest" lb="Indraprastha's halls" />}
          </div>
        )}
        <div className="mt-14 flex justify-between"><Link to="/places" className="text-gold">← All places</Link><Link to={`/places/${next.id}`} className="text-gold">Next: {next.name} →</Link></div>
      </Section>
    </>
  );
}
