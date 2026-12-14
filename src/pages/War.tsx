import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { WAR, DEEP_DIVES } from "@/data/world";
import { Img, Interpretive, PageHero, Particles, Section, speak } from "@/components/ui";

type Pt = [number, number];
const ring = (r: number, n: number, cx = 100, cy = 70): Pt[] => Array.from({ length: n }, (_, i) => [cx + Math.cos((i / n) * 6.283) * r, cy + Math.sin((i / n) * 6.283) * r]);
const line = (a: Pt, b: Pt, n: number): Pt[] => Array.from({ length: n }, (_, i) => [a[0] + ((b[0] - a[0]) * i) / (n - 1), a[1] + ((b[1] - a[1]) * i) / (n - 1)]);

export function formation(name: string): Pt[] {
  switch (name) {
    case "krauncha": return [...line([100, 14], [100, 56], 6), ...line([100, 56], [30, 118], 12), ...line([100, 56], [170, 118], 12), ...line([100, 56], [100, 124], 8)];
    case "garuda": return [...line([100, 20], [100, 110], 9), ...line([100, 50], [14, 28], 12), ...line([100, 50], [186, 28], 12), ...line([100, 60], [30, 100], 7), ...line([100, 60], [170, 100], 7)];
    case "chakra": return [...ring(14, 6), ...ring(30, 12), ...ring(46, 18), ...ring(62, 24)];
    case "mandala": return [[100, 70], ...ring(20, 8), ...ring(40, 14), ...ring(60, 20)];
    case "vajra": return [...line([100, 12], [30, 124], 12), ...line([100, 12], [170, 124], 12), ...line([100, 12], [100, 124], 12)];
    case "ardhachandra": return [...Array.from({ length: 32 }, (_, i): Pt => { const a = Math.PI * (0.1 + (i / 31) * 0.8); return [100 - Math.cos(a) * 80 + 0, 20 + Math.sin(a) * 90]; })].concat(Array.from({ length: 22 }, (_, i): Pt => { const a = Math.PI * (0.15 + (i / 21) * 0.7); return [100 - Math.cos(a) * 55, 28 + Math.sin(a) * 70]; }));
    case "shyena": return [...line([100, 20], [100, 110], 8), ...line([100, 40], [20, 70], 12), ...line([20, 70], [14, 118], 6), ...line([100, 40], [180, 70], 12), ...line([180, 70], [186, 118], 6)];
    case "makara": return [...line([20, 70], [60, 40], 5), ...line([20, 70], [60, 100], 5), ...line([60, 70], [150, 70], 14), ...line([60, 50], [150, 50], 12), ...line([60, 90], [150, 90], 12), ...line([150, 70], [186, 52], 4), ...line([150, 70], [186, 88], 4)];
    case "shakata": return Array.from({ length: 6 }, (_, r) => line([36, 24 + r * 20], [164, 24 + r * 20], 11)).flat();
    default: return [];
  }
}
const NAMES: Record<string, string> = { krauncha: "Krauncha (heron)", garuda: "Garuda (eagle)", chakra: "Chakravyuha (wheel)", mandala: "Mandala (circle)", vajra: "Vajra (thunderbolt)", ardhachandra: "Ardhachandra (crescent)", shyena: "Shyena (hawk)", makara: "Makara (sea-beast)", shakata: "Shakata (cart)" };

function Vyuha({ name, color, side }: { name: string | null; color: string; side: string }) {
  const pts = useMemo(() => (name ? formation(name) : []), [name]);
  return (
    <div className="glass rounded-xl p-3 text-center">
      <p className="text-xs uppercase tracking-widest" style={{ color }}>{side}</p>
      {name ? <svg viewBox="0 0 200 140" className="mx-auto mt-1 w-full max-w-[200px]" role="img" aria-label={`${NAMES[name]} formation diagram`}>{pts.map((p, i) => <motion.circle key={name + i} cx={p[0]} cy={p[1]} r={3} fill={color} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.01 }} />)}</svg> : <div className="flex h-24 items-center justify-center text-xs text-muted">Formation not named in the main line</div>}
      <p className="text-sm">{name ? NAMES[name] : "—"}</p>
    </div>
  );
}

const CMD = [["Bhishma", 1, 10, "#c6d3e8"], ["Drona", 11, 15, "#a18f6b"], ["Karna", 16, 17, "#e8a736"], ["Shalya", 18, 18, "#c9a06b"]] as const;

export default function War() {
  const [sp, setSp] = useSearchParams();
  const [day, setDay] = useState(Math.min(18, Math.max(1, Number(sp.get("day")) || 1)));
  const [auto, setAuto] = useState(false);
  const [dive, setDive] = useState<string | null>(null);
  const d = WAR[day - 1];
  const timer = useRef(0);
  useEffect(() => { setSp({ day: String(day) }, { replace: true }); }, [day]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!auto) return;
    const text = `Day ${d.day}. The Kauravas are led by ${d.kaurava}. ${d.events} ${d.turning}`;
    let ended = false;
    const next = () => { if (ended) return; ended = true; setTimeout(() => (d.day < 18 ? setDay(d.day + 1) : setAuto(false)), 1200); };
    const cancel = speak(text, "en-IN", 1, { onEnd: next });
    timer.current = window.setTimeout(next, 26000);
    return () => { ended = true; clearTimeout(timer.current); cancel(); };
  }, [auto, day]); // eslint-disable-line react-hooks/exhaustive-deps
  const fallen = WAR.flatMap((w) => w.deaths.map((n) => ({ n, day: w.day })));

  return (
    <>
      <PageHero title="Kurukshetra" kicker="Eighteen days" sub="Four commanders, a dozen formations and the moment each turning point turned." img="war" />
      <Section>
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <button onClick={() => setAuto((a) => !a)} className={`rounded-full px-5 py-2 font-semibold ${auto ? "bg-crimson text-white" : "bg-gold text-[#101028]"}`}>{auto ? "■ Stop Cinematic War Mode" : "🎬 Cinematic War Mode"}</button>
          <span className="text-sm text-muted">Auto-plays all eighteen days with narration.</span>
        </div>

        <div className="mb-8">
          <div className="flex h-8 overflow-hidden rounded-full border border-line text-[11px]" aria-label="Commanders by day">
            {CMD.map(([n, a, b, c]) => <button key={n} onClick={() => setDay(a)} className="flex items-center justify-center text-[#101028]" style={{ width: `${((b - a + 1) / 18) * 100}%`, background: c }}>{n} · {a === b ? `day ${a}` : `${a}-${b}`}</button>)}
          </div>
          <input type="range" min={1} max={18} value={day} onChange={(e) => { setAuto(false); setDay(+e.target.value); }} className="mt-4 w-full accent-[var(--crimson)]" aria-label="Day scrubber" />
          <div className="mt-2 flex flex-wrap gap-1.5">{WAR.map((w) => <button key={w.day} onClick={() => { setAuto(false); setDay(w.day); }} aria-label={`Day ${w.day}`} aria-pressed={w.day === day} className={`h-9 w-9 rounded-full border text-sm ${w.day === day ? "border-crimson bg-crimson text-white" : "border-line text-muted hover:border-gold"}`}>{w.day}</button>)}</div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={day} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
            <div className="relative min-h-[22rem] overflow-hidden rounded-2xl ornament">
              <Img k={d.img} ken className="absolute inset-0 h-full w-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" /><Particles count={25} color="255,120,90" />
              <div className="absolute bottom-0 p-6 text-[#f3ead7]"><p className="text-xs uppercase tracking-[0.4em] text-[#e0b455]">Day</p><h2 className="gold-text text-7xl font-bold">{d.day}</h2><p className="serif mt-2 text-xl italic">{d.turning}</p></div>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 text-center text-sm"><div className="glass rounded-xl p-3"><p className="text-xs uppercase tracking-widest text-[#f87171]">Kaurava commander</p><p className="text-xl">{d.kaurava}</p></div><div className="glass rounded-xl p-3"><p className="text-xs uppercase tracking-widest text-[#38bdf8]">Pandava commander</p><p className="text-xl">{d.pandava}</p></div></div>
              <div className="grid grid-cols-2 gap-3"><Vyuha name={d.kv} color="#f87171" side="Kaurava formation" /><Vyuha name={d.pv} color="#38bdf8" side="Pandava formation" /></div>
              <div className="glass rounded-xl p-4"><h3 className="text-sm uppercase tracking-widest text-gold">What happened</h3><p className="serif mt-1 text-xl">{d.events}</p><button className="mt-2 text-sm text-muted" onClick={() => speak(d.events, "en-IN")}>🔊 Narrate</button></div>
              <div className="glass rounded-xl p-4"><h3 className="text-sm uppercase tracking-widest text-gold">Notable falls</h3><p className="mt-1">{d.deaths.length ? d.deaths.join(" · ") : "No principal warrior fell today."}</p></div>
            </div>
          </motion.div>
        </AnimatePresence>
        <Interpretive>Formation names and diagrams follow traditional listings; the text names fewer formations than later summaries, and the shapes drawn are schematic.</Interpretive>

        <h2 className="mt-16 text-3xl">Deep dives</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DEEP_DIVES.map((x) => (
            <button key={x.id} onClick={() => setDive(dive === x.id ? null : x.id)} aria-expanded={dive === x.id} className="group relative overflow-hidden rounded-2xl text-left ornament">
              <div className="relative h-40"><Img k={x.img} className="absolute inset-0 h-full w-full transition duration-700 group-hover:scale-110" /><div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" /><h3 className="absolute bottom-3 left-4 text-xl text-[#f3ead7]">{x.title}</h3></div>
              {dive === x.id && <div className="glass p-4"><p className="serif text-xl">{x.text}</p><span className="mt-2 inline-block text-sm text-gold" onClick={(e) => { e.stopPropagation(); speak(x.text, "en-IN"); }}>🔊 Listen</span></div>}
            </button>
          ))}
        </div>

        <h2 className="mt-16 text-3xl">Fallen heroes</h2>
        <p className="mt-1 text-sm text-muted">A memorial for those named in the text. Many thousands more are not.</p>
        <ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {fallen.map((f) => <li key={`${f.day}-${f.n}`}><button onClick={() => { setAuto(false); setDay(f.day); window.scrollTo({ top: 400, behavior: "smooth" }); }} className="flex w-full items-center gap-3 rounded-lg border border-line px-3 py-2 text-left hover:border-gold"><span className="flame text-lg">🪔</span><span className="flex-1">{f.n}</span><span className="text-xs text-muted">Day {f.day}</span></button></li>)}
        </ul>
        <p className="mt-10 text-sm text-muted">Read the chapters: <Link className="text-gold" to="/story/bhishma">Bhishma</Link> · <Link className="text-gold" to="/story/drona">Drona</Link> · <Link className="text-gold" to="/story/karna">Karna</Link> · <Link className="text-gold" to="/story/shalya">Shalya</Link></p>
      </Section>
    </>
  );
}
