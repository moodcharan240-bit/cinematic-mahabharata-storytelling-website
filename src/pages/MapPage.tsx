import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import PanZoom from "@/components/PanZoom";
import { Interpretive, PageHero, Section, speak } from "@/components/ui";
import { REGIONS, RIVERS, ROUTES, PLACES, type Region } from "@/data/world";
import { CHAR_MAP } from "@/data/characters";

const SIDE = { P: "#38bdf8", K: "#f87171", N: "#a3a3a3" } as const;
const FORESTS: [number, number, string][] = [[470, 305, "Khandava"], [380, 270, "Kamyaka"], [570, 300, "Naimisha"], [520, 450, "Dandaka"], [700, 400, "Vindhya woods"]];
const TRADE: [number, number][][] = [[[150, 170], [330, 180], [455, 262], [525, 295], [645, 345], [745, 335], [815, 345]], [[240, 480], [440, 475], [530, 425], [525, 295]], [[815, 345], [885, 430], [805, 520]]];
const MODERN = "M300,110 L420,95 L520,120 L640,140 L760,170 L930,215 L960,260 L900,300 L920,380 L880,470 L830,560 L740,640 L640,690 L560,720 L500,690 L440,600 L360,540 L260,520 L200,480 L170,420 L205,340 L230,260 L260,170 Z";
const CITIES: [string, number, number][] = [["Delhi", 460, 285], ["Varanasi", 648, 345], ["Patna", 740, 340], ["Mumbai", 300, 520], ["Kolkata", 860, 430], ["Dwarka", 240, 480]];

type Layers = { kingdoms: boolean; rivers: boolean; forests: boolean; trade: boolean; alliances: boolean };

export default function MapPage() {
  const [layers, setLayers] = useState<Layers>({ kingdoms: true, rivers: true, forests: true, trade: false, alliances: false });
  const [sel, setSel] = useState<Region | null>(null);
  const [hov, setHov] = useState<string | null>(null);
  const [route, setRoute] = useState<keyof typeof ROUTES | null>(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [now, setNow] = useState(0);
  const timer = useRef<number>(0);

  const R = route ? ROUTES[route] : null;
  useEffect(() => {
    if (!playing || !R) return;
    timer.current = window.setTimeout(() => {
      if (step < R.stops.length - 1) setStep(step + 1); else setPlaying(false);
    }, 3800);
    speak(`${R.stops[step].label}. ${R.stops[step].text}`, "en-IN", 0.95);
    return () => { clearTimeout(timer.current); window.speechSynthesis?.cancel(); };
  }, [playing, step, R]);

  const start = (k: keyof typeof ROUTES) => { setRoute(k); setStep(0); setPlaying(true); setSel(null); };
  const path = R ? "M" + R.stops.map((s) => `${s.x},${s.y}`).join(" L") : "";
  const tog = (k: keyof Layers) => setLayers((l) => ({ ...l, [k]: !l[k] }));
  const place = sel ? PLACES.find((p) => Math.hypot(p.mx - sel.x, p.my - sel.y) < 60) : undefined;

  return (
    <>
      <PageHero title="The Map" kicker="Bharatavarsha" sub="Janapadas, rivers, forests, alliances and four journeys. Hand-drawn in spirit, reconstructed in judgement." img="forest" pos="30% 60%" />
      <Section>
        <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Map layers">
          {([["kingdoms", "Kingdoms"], ["rivers", "Rivers"], ["forests", "Forests"], ["trade", "Trade routes"], ["alliances", "War alliances"]] as [keyof Layers, string][]).map(([k, l]) => <button key={k} aria-pressed={layers[k]} onClick={() => tog(k)} className={`rounded-full border px-4 py-1.5 text-sm ${layers[k] ? "border-gold bg-gold/20 text-gold" : "border-line text-muted"}`}>{l}</button>)}
        </div>
        <div className="mb-4 flex flex-wrap items-center gap-2"><span className="text-xs uppercase tracking-widest text-muted">Journey mode:</span>
          {(Object.keys(ROUTES) as (keyof typeof ROUTES)[]).map((k) => <button key={k} onClick={() => start(k)} className={`rounded-full border px-4 py-1.5 text-sm ${route === k ? "border-gold text-gold" : "border-line"}`} style={route === k ? { background: ROUTES[k].color + "22" } : undefined}>▶ {ROUTES[k].name}</button>)}
          {R && <><button onClick={() => setPlaying((p) => !p)} className="rounded-full bg-gold px-4 py-1.5 text-sm font-semibold text-[#101028]">{playing ? "Pause" : "Play"}</button><button onClick={() => { setRoute(null); setPlaying(false); }} className="text-sm text-muted">Clear</button></>}
        </div>

        <div className="grid gap-5 lg:grid-cols-[1fr_21rem]">
          <div className="relative">
            <PanZoom w={1000} h={760} label="Illustrated map of ancient Bharatavarsha" className="aspect-[1000/760] bg-gradient-to-br from-[#e9d7a8] to-[#c9ae72]">
              <defs>
                <filter id="rough"><feTurbulence baseFrequency="0.035" numOctaves="2" seed="4" /><feDisplacementMap in="SourceGraphic" scale="9" /></filter>
                <radialGradient id="sea"><stop offset="0" stopColor="#4aa5a5" stopOpacity=".5" /><stop offset="1" stopColor="#1b6f73" stopOpacity=".05" /></radialGradient>
                <clipPath id="modernClip"><rect x="0" y="0" width={now * 10} height="760" /></clipPath>
              </defs>
              <rect width="1000" height="760" fill="#e3cf9b" />
              <ellipse cx="90" cy="600" rx="170" ry="190" fill="url(#sea)" /><ellipse cx="930" cy="640" rx="190" ry="170" fill="url(#sea)" />
              <text x="60" y="640" fill="#1b6f73" fontSize="17" fontStyle="italic" opacity=".8" fontFamily="Cormorant Garamond, serif">Western ocean</text>
              <text x="810" y="690" fill="#1b6f73" fontSize="17" fontStyle="italic" opacity=".8" fontFamily="Cormorant Garamond, serif">Eastern ocean</text>
              {Array.from({ length: 26 }).map((_, i) => <path key={i} d={`M${60 + i * 36},${95 - (i % 3) * 8} l18,-38 l18,38 z`} fill="#fff" stroke="#8a6d3b" strokeWidth="1.2" opacity=".85" />)}
              <text x="500" y="38" textAnchor="middle" fill="#6b4a1a" fontSize="20" letterSpacing="8" fontFamily="Cinzel, serif">HIMAVAT</text>
              {layers.rivers && RIVERS.map((r) => <g key={r.id}><path d={r.d} fill="none" stroke="#2b8fa0" strokeWidth={r.id === "ganga" ? 5 : 3.5} strokeDasharray={r.dash ? "8 8" : undefined} strokeLinecap="round" filter="url(#rough)" /><text fontSize="12" fill="#175e6e" fontStyle="italic"><textPath href={`#rp-${r.id}`} startOffset="8%">{r.name}</textPath></text><path id={`rp-${r.id}`} d={r.d} fill="none" /></g>)}
              {layers.trade && TRADE.map((t, i) => <polyline key={i} points={t.map((p) => p.join(",")).join(" ")} fill="none" stroke="#7a4a12" strokeWidth="2" strokeDasharray="3 7" />)}
              {layers.forests && FORESTS.map(([x, y, n]) => <g key={n} opacity=".85">{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${x + i * 12 - 24},${y + (i % 2) * 8} l6,-16 l6,16 z`} fill="#3a7a3a" />)}<text x={x} y={y + 26} textAnchor="middle" fontSize="11" fill="#1f4d1f">{n}</text></g>)}
              {layers.kingdoms && REGIONS.map((r) => {
                const col = layers.alliances ? SIDE[r.side] : "#a0722a";
                return (
                  <g key={r.id} onClick={() => { setSel(r); setRoute(null); setPlaying(false); }} onMouseEnter={() => setHov(r.id)} onMouseLeave={() => setHov(null)} className="cursor-pointer" tabIndex={0} role="button" aria-label={`${r.name} region`} onKeyDown={(e) => e.key === "Enter" && setSel(r)}>
                    <circle cx={r.x} cy={r.y} r={r.r + (hov === r.id || sel?.id === r.id ? 6 : 0)} fill={col} fillOpacity={layers.alliances ? 0.38 : 0.2} stroke={col} strokeWidth={sel?.id === r.id ? 3 : 1.5} filter="url(#rough)" style={{ transition: "all .25s" }} />
                    <text x={r.x} y={r.y + 4} textAnchor="middle" fontSize="12.5" fill="#3a2508" fontFamily="Cinzel, serif" fontWeight="600" pointerEvents="none">{r.name}</text>
                  </g>
                );
              })}
              {R && <>
                <path d={path} fill="none" stroke={R.color} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity=".2" />
                <motion.path d={path} fill="none" stroke={R.color} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={false} animate={{ pathLength: R.stops.length > 1 ? step / (R.stops.length - 1) : 1 }} transition={{ duration: 3, ease: "easeInOut" }} style={{ filter: `drop-shadow(0 0 6px ${R.color})` }} />
                {R.stops.map((s, i) => i <= step && <g key={i}><circle cx={s.x} cy={s.y} r="9" fill={R.color} stroke="#fff" strokeWidth="2" /><text x={s.x + 13} y={s.y - 10} fontSize="13" fontWeight="700" fill="#2a1a05" stroke="#f3e5bd" strokeWidth="3" paintOrder="stroke">{s.label}</text></g>)}
              </>}
              {now > 0 && <g clipPath="url(#modernClip)"><path d={MODERN} fill="rgba(30,60,120,.12)" stroke="#1e3c78" strokeWidth="3" strokeDasharray="10 6" />{CITIES.map(([n, x, y]) => <g key={n}><rect x={x - 4} y={y - 4} width="8" height="8" fill="#1e3c78" /><text x={x + 8} y={y + 4} fontSize="12" fill="#1e3c78" fontWeight="700">{n}</text></g>)}</g>}
            </PanZoom>
            <div className="glass mt-3 flex items-center gap-4 rounded-xl px-4 py-3 text-sm"><label htmlFor="tv" className="shrink-0 text-muted">Then vs Now</label><input id="tv" type="range" min={0} max={100} value={now} onChange={(e) => setNow(+e.target.value)} className="w-full accent-[var(--gold)]" /><span className="shrink-0 text-xs text-muted">Modern outline</span></div>
            {layers.alliances && <p className="mt-2 flex gap-4 text-sm"><span style={{ color: SIDE.P }}>■ Pandava-leaning</span><span style={{ color: SIDE.K }}>■ Kaurava-leaning</span><span style={{ color: SIDE.N }}>■ Neutral / divided</span></p>}
            <Interpretive>Positions, borders and alliances are an editorial reconstruction from the text's geography, not a surveyed map. Janapada locations are approximate and debated by scholars; the modern outline is schematic.</Interpretive>
          </div>

          <aside className="glass h-fit rounded-2xl p-5 lg:sticky lg:top-24" aria-live="polite">
            {R ? (
              <div><p className="text-xs uppercase tracking-widest" style={{ color: R.color }}>Journey {step + 1} / {R.stops.length}</p><h2 className="mt-1 text-2xl">{R.name}</h2><p className="text-sm text-muted">{R.note}</p>
                <div className="mt-4 rounded-xl border border-line p-4"><h3 className="text-xl text-gold">{R.stops[step].label}</h3><p className="serif mt-1 text-xl">{R.stops[step].text}</p></div>
                <div className="mt-3 flex gap-2"><button disabled={step === 0} onClick={() => { setPlaying(false); setStep(step - 1); }} className="rounded-full border border-line px-3 py-1 disabled:opacity-40">← Prev</button><button disabled={step >= R.stops.length - 1} onClick={() => { setPlaying(false); setStep(step + 1); }} className="rounded-full border border-line px-3 py-1 disabled:opacity-40">Next →</button></div></div>
            ) : sel ? (
              <div><p className="text-xs uppercase tracking-widest" style={{ color: SIDE[sel.side] }}>{sel.side === "P" ? "Pandava-leaning" : sel.side === "K" ? "Kaurava-leaning" : "Neutral or divided"}</p><h2 className="mt-1 text-3xl">{sel.name}</h2><p className="serif mt-3 text-xl">{sel.note}</p><p className="mt-3 text-sm"><b className="text-gold">Rulers:</b> {sel.rulers}</p>
                {sel.chars.length > 0 && <p className="mt-3 flex flex-wrap gap-2 text-sm">{sel.chars.map((c) => <Link key={c} to={`/characters/${c}`} className="rounded-full border border-line px-3 py-1 hover:border-gold">{CHAR_MAP[c]?.name}</Link>)}</p>}
                {place && <Link to={`/places/${place.id}`} className="mt-4 block rounded-xl bg-gold px-4 py-2 text-center font-semibold text-[#101028]">Explore {place.name} →</Link>}</div>
            ) : <div><h2 className="text-2xl">Explore</h2><p className="serif mt-2 text-xl text-muted">Click a kingdom for its history and people, toggle layers, drag to pan, scroll or pinch to zoom, or press a journey to watch the route draw itself while it is narrated.</p></div>}
          </aside>
        </div>
      </Section>
    </>
  );
}
