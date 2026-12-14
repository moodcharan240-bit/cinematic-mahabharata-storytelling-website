import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LIFE } from "@/data/world";
import { Img, Interpretive, PageHero, Reveal, Section, Tilt, speak } from "@/components/ui";

export function LifeIndex() {
  return (
    <>
      <PageHero title="Ancient Life" kicker="A museum in twelve rooms" sub="How kings governed, how armies were counted, what children learned, what people wore and ate. Described as the text portrays it." img="life" />
      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {LIFE.map((r, i) => (
            <Reveal key={r.id} delay={(i % 3) * 0.05}>
              <Tilt className="rounded-2xl"><Link to={`/life/${r.id}`} className="group relative block h-64 overflow-hidden rounded-2xl ornament"><Img k={r.img} pos={r.pos} className="absolute inset-0 h-full w-full transition duration-700 group-hover:scale-110" /><div className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent" /><div className="absolute bottom-0 p-5 text-[#f3ead7]"><p className="text-[10px] uppercase tracking-[0.3em] text-[#e0b455]">Room {i + 1}</p><h2 className="text-xl">{r.title}</h2></div></Link></Tilt>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}

export function LifeRoom() {
  const { room = "" } = useParams();
  const i = LIFE.findIndex((r) => r.id === room);
  const r = LIFE[i];
  const [hs, setHs] = useState<number | null>(null);
  if (!r) return <Section><p className="pt-32">Room not found. <Link to="/life" className="text-gold">All rooms</Link></p></Section>;
  const next = LIFE[(i + 1) % LIFE.length], prev = LIFE[(i - 1 + LIFE.length) % LIFE.length];
  return (
    <>
      <header className="relative h-[70vh] min-h-[460px] overflow-hidden">
        <Img k={r.img} pos={r.pos} ken eager className="h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/10 to-bg/30" />
        {r.spots.map((h, n) => (
          <button key={h.label} onMouseEnter={() => setHs(n)} onClick={() => setHs(hs === n ? null : n)} aria-label={`Annotation ${h.label}`} className="absolute z-10 -translate-x-1/2 -translate-y-1/2" style={{ left: `${h.x}%`, top: `${h.y * 0.8}%` }}>
            <span className="absolute inset-0 rounded-full bg-gold/60" style={{ animation: "pulse-ring 2s infinite" }} /><span className="relative flex h-7 w-7 items-center justify-center rounded-full border-2 border-gold bg-bg/80 text-xs text-gold">{n + 1}</span>
            <AnimatePresence>{hs === n && <motion.span initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="glass absolute left-1/2 top-9 w-56 -translate-x-1/2 rounded-xl p-3 text-left text-sm"><b className="block text-gold">{h.label}</b>{h.text}</motion.span>}</AnimatePresence>
          </button>
        ))}
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-5xl px-5 pb-8"><p className="text-xs uppercase tracking-[0.4em] text-gold">Room {i + 1} of {LIFE.length}</p><h1 className="ink gold-text text-4xl font-bold sm:text-6xl">{r.title}</h1></div>
      </header>
      <Section>
        <div className="mx-auto max-w-3xl">
          <p className="serif text-3xl leading-snug">{r.intro}</p>
          <button onClick={() => speak(r.intro + " " + r.facts.join(". "), "en-IN", 0.95)} className="mt-4 rounded-full border border-line px-4 py-2 text-sm hover:border-gold">🔊 Hear a short explainer</button>
          <h2 className="mt-10 text-sm uppercase tracking-widest text-gold">What we can say</h2>
          <ul className="serif mt-3 space-y-2 text-2xl">{r.facts.map((f) => <li key={f}>◆ {f}</li>)}</ul>
          <Interpretive>{r.caution}</Interpretive>
          <p className="mt-3 text-xs text-muted">Annotation markers are interpretive notes; the artwork is imaginative and not an archaeological reconstruction.</p>
          <div className="mt-12 flex justify-between text-gold"><Link to={`/life/${prev.id}`}>← {prev.title}</Link><Link to={`/life/${next.id}`}>{next.title} →</Link></div>
        </div>
      </Section>
    </>
  );
}
