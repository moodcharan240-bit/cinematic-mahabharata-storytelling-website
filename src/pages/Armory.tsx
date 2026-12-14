import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { WEAPONS, type Weapon } from "@/data/world";
import { CHAR_MAP } from "@/data/characters";
import { Badge, PageHero, Reveal, Section, SymIcon, Tilt } from "@/components/ui";
import { chime } from "@/lib/audio";

const TYPES = ["All", ...Array.from(new Set(WEAPONS.map((w) => w.type)))];

export default function Armory() {
  const [sp, setSp] = useSearchParams();
  const [type, setType] = useState("All");
  const [owner, setOwner] = useState("All");
  const [duel, setDuel] = useState<string[]>([]);
  const owners = useMemo(() => ["All", ...Array.from(new Set(WEAPONS.map((w) => w.owner)))], []);
  const list = WEAPONS.filter((w) => (type === "All" || w.type === type) && (owner === "All" || w.owner === owner));
  const open = WEAPONS.find((w) => w.id === sp.get("w"));
  const [mx, setMx] = useState({ x: 50, y: 40 });
  const accent = (w: Weapon) => CHAR_MAP[w.owner]?.accent ?? "#e0b455";
  const toggleDuel = (id: string) => setDuel((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d.slice(-1), id]));
  const dw = duel.map((id) => WEAPONS.find((w) => w.id === id)!).filter(Boolean);

  return (
    <>
      <PageHero title="The Armory" kicker={`${WEAPONS.length} divine arms`} sub="Bows that sing, discs that return, spears that strike once. Choose one and step into its light." img="armory" />
      <Section>
        <div className="mb-6 flex flex-wrap items-center gap-2" role="group" aria-label="Filters">
          {TYPES.map((t) => <button key={t} aria-pressed={type === t} onClick={() => setType(t)} className={`rounded-full border px-3 py-1 text-sm ${type === t ? "border-gold bg-gold/20 text-gold" : "border-line text-muted"}`}>{t}</button>)}
          <select value={owner} onChange={(e) => setOwner(e.target.value)} className="glass ml-auto rounded-full px-3 py-1.5 text-sm" aria-label="Filter by owner">{owners.map((o) => <option className="text-black" key={o} value={o}>{o === "All" ? "Any owner" : CHAR_MAP[o]?.name}</option>)}</select>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {list.map((w, i) => (
            <Reveal key={w.id} delay={(i % 4) * 0.04}>
              <Tilt glow={accent(w)} className="rounded-2xl">
                <div className="glass relative rounded-2xl p-5">
                  <button onClick={() => { chime(); setSp({ w: w.id }); }} className="block w-full text-left" aria-label={`Inspect ${w.name}`}>
                    <div className="mb-3 flex justify-center rounded-xl py-5" style={{ background: `radial-gradient(circle, ${accent(w)}33, transparent 70%)` }}><SymIcon sym={w.sym} size={72} color={accent(w)} /></div>
                    <p className="text-[10px] uppercase tracking-widest" style={{ color: accent(w) }}>{w.type}</p>
                    <h2 className="text-lg leading-tight">{w.name}</h2><p className="dev text-gold">{w.dev}</p><p className="mt-1 text-xs text-muted">{CHAR_MAP[w.owner]?.name}</p>
                  </button>
                  <label className="mt-3 flex items-center gap-2 text-xs text-muted"><input type="checkbox" checked={duel.includes(w.id)} onChange={() => toggleDuel(w.id)} /> Duel</label>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>

        <AnimatePresence>
          {dw.length === 2 && (
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="glass ornament mt-12 rounded-2xl p-6">
              <h2 className="text-2xl">Weapon duel</h2>
              <div className="mt-4 grid items-center gap-4 sm:grid-cols-[1fr_auto_1fr]">
                {dw.map((w, i) => <div key={w.id} className={i === 1 ? "sm:order-3" : ""}><div className="flex items-center gap-3"><SymIcon sym={w.sym} size={48} color={accent(w)} /><div><h3 className="text-xl">{w.name}</h3><p className="text-sm text-muted">{CHAR_MAP[w.owner]?.name}</p></div></div><div className="mt-3 h-3 overflow-hidden rounded-full bg-fg/10"><motion.div initial={{ width: 0 }} animate={{ width: `${w.rating * 10}%` }} transition={{ duration: 1 }} className="h-full" style={{ background: accent(w) }} /></div><p className="mt-1 text-xs text-muted">Power in the text: {w.rating}/10 (interpretive)</p><p className="serif mt-2 text-lg">{w.power}</p><p className="mt-1 text-sm"><b className="text-gold">Rules:</b> {w.rules || "None recorded."}</p></div>)}
                <span className="gold-text text-center font-display text-3xl sm:order-2">VS</span>
              </div>
              <p className="mt-4 text-sm text-muted">Ratings reflect how the text describes each arm's reach, not a real contest. Many of these were never meant to meet.</p>
            </motion.div>
          )}
        </AnimatePresence>
        {duel.length === 1 && <p className="mt-6 text-center text-sm text-muted">Pick one more arm to start a duel.</p>}
      </Section>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[85] flex items-center justify-center bg-black/85 p-4" onClick={() => setSp({})} onMouseMove={(e) => setMx({ x: (e.clientX / window.innerWidth) * 100, y: (e.clientY / window.innerHeight) * 100 })} role="dialog" aria-label={open.name}>
            <div className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(circle at ${mx.x}% ${mx.y}%, ${accent(open)}55, transparent 28%)` }} />
            <motion.div initial={{ scale: 0.85, y: 30 }} animate={{ scale: 1, y: 0 }} onClick={(e) => e.stopPropagation()} className="glass ornament relative grid max-h-[90vh] w-full max-w-3xl gap-6 overflow-auto rounded-2xl p-6 sm:grid-cols-[14rem_1fr]">
              <button onClick={() => setSp({})} aria-label="Close" className="absolute right-4 top-2 text-3xl text-muted">×</button>
              <div className="flex items-center justify-center rounded-xl" style={{ background: `radial-gradient(circle, ${accent(open)}44, transparent 70%)` }}><SymIcon sym={open.sym} size={170} color={accent(open)} draw /></div>
              <div>
                <p className="text-xs uppercase tracking-widest" style={{ color: accent(open) }}>{open.type}</p>
                <h2 className="text-4xl">{open.name}</h2><p className="dev text-2xl text-gold">{open.dev}</p><div className="mt-2"><Badge status={open.status} /></div>
                <dl className="serif mt-4 space-y-3 text-xl"><div><dt className="font-sans text-xs uppercase tracking-widest text-muted">Origin</dt><dd>{open.origin || "Not specified in the text."}</dd></div><div><dt className="font-sans text-xs uppercase tracking-widest text-muted">Power</dt><dd>{open.power}</dd></div><div><dt className="font-sans text-xs uppercase tracking-widest text-muted">Rules of use</dt><dd>{open.rules || "None recorded."}</dd></div><div><dt className="font-sans text-xs uppercase tracking-widest text-muted">Scenes</dt><dd>{open.scenes}</dd></div></dl>
                <Link to={`/characters/${open.owner}`} className="mt-5 inline-block rounded-full px-4 py-2 font-sans text-sm font-semibold text-[#101028]" style={{ background: accent(open) }}>Wielder: {CHAR_MAP[open.owner]?.name} →</Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
