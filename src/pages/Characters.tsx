import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { CHARACTERS, CHAR_MAP, type Character, type Faction } from "@/data/characters";
import { PARVAS, getParva } from "@/data/parvas";
import { PLACES, WEAPONS } from "@/data/world";
import { Badge, PageHero, Particles, Portrait, Radar, Reveal, RichText, Section, SymIcon, Tilt, speak } from "@/components/ui";
import { useStore } from "@/lib/store";
import { chime } from "@/lib/audio";

const FACTIONS: ("All" | Faction)[] = ["All", "Pandava", "Kaurava", "Elder", "Yadava", "Ally", "Other"];
const hidden = new Set(["barbarika"]);
const DISCOVER = ["Ulupi", "Chitrangada of Manipura", "Dushala", "The five Upapandavas", "Rukmini", "Satyabhama", "Pradyumna", "Sudeshna", "Kamsa", "Takshaka", "Alambusha", "Susharma", "Janamejaya", "Ambika and Ambalika", "Amba", "Dhrishtaketu", "Supratika (the elephant)"];

export function Characters() {
  const [f, setF] = useState<"All" | Faction>("All");
  const [q, setQ] = useState("");
  const list = useMemo(() => CHARACTERS.filter((c) => !hidden.has(c.id) && (f === "All" || c.faction === f) && (!q || (c.name + c.iast + c.dev + c.hi + c.te + c.epithets.join(" ")).toLowerCase().includes(q.toLowerCase()))), [f, q]);
  return (
    <>
      <PageHero title="The People" kicker={`${CHARACTERS.length - 1} dossiers`} sub="Every face has a reason. Choose one and watch them arrive." img="gita" pos="50% 40%" />
      <Section>
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by faction">{FACTIONS.map((x) => <button key={x} onClick={() => setF(x)} aria-pressed={f === x} className={`rounded-full border px-4 py-1.5 text-sm ${f === x ? "border-gold bg-gold/20 text-gold" : "border-line text-muted"}`}>{x}</button>)}</div>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter by name, Devanagari, epithet…" className="glass ml-auto min-w-[14rem] rounded-full px-4 py-2 text-sm outline-none" aria-label="Filter characters" />
          <Link to="/compare" className="rounded-full bg-gold px-4 py-2 text-sm font-semibold text-[#101028]">⚖ Compare mode</Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {list.map((c, i) => (
            <Reveal key={c.id} delay={(i % 5) * 0.04}>
              <Tilt glow={c.accent} className="rounded-xl"><Link to={`/characters/${c.id}`} onMouseEnter={chime} className="group relative block overflow-hidden rounded-xl"><Portrait c={c} className="w-full transition duration-500 group-hover:scale-105" />{c.hero && <span className="absolute right-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-[10px] uppercase tracking-widest text-gold">Hero</span>}</Link></Tilt>
            </Reveal>
          ))}
        </div>
        {!list.length && <p className="py-20 text-center text-muted">No one by that name… yet.</p>}
        <div className="mt-16 glass rounded-2xl p-6"><h2 className="text-2xl">Characters to Discover</h2><p className="mt-1 text-sm text-muted">Minor figures awaiting their own dossier. Search the chapters for them.</p><p className="mt-4 flex flex-wrap gap-2">{DISCOVER.map((d) => <span key={d} className="rounded-full border border-line px-3 py-1 text-sm">{d}</span>)}</p></div>
      </Section>
    </>
  );
}

const rgb = (hex: string) => { const n = parseInt(hex.slice(1), 16); return `${n >> 16},${(n >> 8) & 255},${n & 255}`; };

function RevealSequence({ c, done }: { c: Character; done: () => void }) {
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState("");
  useEffect(() => {
    const ts = [setTimeout(() => setStep(1), 400), setTimeout(() => setStep(2), 2300), setTimeout(() => setStep(3), 4000), setTimeout(() => setStep(4), 5000)];
    return () => ts.forEach(clearTimeout);
  }, []);
  useEffect(() => {
    if (step < 4) return;
    let i = 0;
    const t = setInterval(() => { i++; setTyped(c.trait.slice(0, i)); if (i >= c.trait.length) { clearInterval(t); setTimeout(done, 1800); } }, 38);
    return () => clearInterval(t);
  }, [step, c.trait, done]);
  const heavy = c.id === "bhima";
  return (
    <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.9 }} className="fixed inset-0 z-[95] flex flex-col items-center justify-center overflow-hidden bg-[#070816] text-[#f3ead7]" role="dialog" aria-label={`Reveal: ${c.name}`}>
      <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 50% 45%, ${c.accent}33, transparent 60%)` }} />
      <Particles count={70} color={rgb(c.accent)} />
      {c.id === "krishna" && [0, 1, 2].map((i) => <span key={i} className="absolute left-1/2 top-[40%] h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border" style={{ borderColor: c.accent, animation: `pulse-ring 3s ${i}s infinite` }} />)}
      {c.id === "karna" && <div className="absolute left-1/2 top-[38%] h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl" style={{ background: `radial-gradient(${c.accent}77, transparent 65%)`, animation: "pulse-ring 4s infinite" }} />}
      <div className="relative flex flex-col items-center px-5 text-center">
        <div className="relative h-56 w-44 sm:h-72 sm:w-56">
          {step >= 1 && <div className="absolute inset-0 flex items-center justify-center"><SymIcon sym={c.sym} size={200} color={c.accent} draw /></div>}
          {step >= 3 && <motion.div initial={{ clipPath: "circle(0% at 50% 50%)" }} animate={{ clipPath: "circle(75% at 50% 50%)" }} transition={{ duration: heavy ? 1.2 : 1.8, ease: heavy ? [0.9, 0, 0.1, 1] : [0.2, 0.7, 0.2, 1] }} className="absolute inset-0 overflow-hidden rounded-xl border border-gold/50 bg-bg"><Portrait c={c} className="h-full w-full" /></motion.div>}
        </div>
        {step >= 2 && (
          <div className="mt-6">
            <h2 className="dev ink text-6xl sm:text-8xl" style={{ color: c.accent, fontFamily: '"Tiro Devanagari Hindi", serif' }}>{c.dev}</h2>
            <h1 className="ink mt-1 text-3xl tracking-[0.35em] sm:text-5xl" style={{ animationDelay: ".8s" }}>{c.name.toUpperCase()}</h1>
            <p className="ink mt-3 text-sm tracking-widest opacity-80 sm:text-lg" style={{ animationDelay: "1.6s" }}>{c.epithets.slice(0, 4).join(" · ")}</p>
          </div>
        )}
        <p className="serif mt-6 min-h-[3.5rem] max-w-xl text-2xl italic sm:text-3xl" aria-live="polite">{typed}<span className="animate-pulse">|</span></p>
      </div>
      <button onClick={done} className="absolute bottom-8 right-6 rounded-full border border-[#e0b455] px-5 py-2 text-sm text-[#e0b455]">Skip ›</button>
    </motion.div>
  );
}

const TABS = ["Overview", "Origins", "Life story", "Powers & weapons", "Skills", "Boons & vows", "In the war", "Relationships", "Key moments", "Words", "Death & legacy", "Dharma lens", "Facts vs traditions", "Sources"] as const;

function RelGraph({ c }: { c: Character }) {
  const rel = c.relations ?? [];
  const nav = useNavigate();
  if (!rel.length) return <p className="text-muted">Relationship data for this figure is still growing.</p>;
  return (
    <svg viewBox="0 0 500 360" className="w-full max-w-xl" role="img" aria-label={`Relationships of ${c.name}`}>
      {rel.map((r, i) => { const a = (Math.PI * 2 * i) / rel.length - Math.PI / 2; const x = 250 + Math.cos(a) * 140, y = 180 + Math.sin(a) * 120; return <line key={r.id} x1={250} y1={180} x2={x} y2={y} stroke={c.accent} strokeOpacity={0.5} />; })}
      <circle cx={250} cy={180} r={36} fill={c.accent} fillOpacity={0.25} stroke={c.accent} /><text x={250} y={184} textAnchor="middle" fill="var(--fg)" fontSize="12">{c.name}</text>
      {rel.map((r, i) => {
        const a = (Math.PI * 2 * i) / rel.length - Math.PI / 2; const x = 250 + Math.cos(a) * 140, y = 180 + Math.sin(a) * 120; const o = CHAR_MAP[r.id];
        return (
          <g key={r.id} className="cursor-pointer" onClick={() => nav(`/characters/${r.id}`)} tabIndex={0} role="link" aria-label={`${o?.name}: ${r.rel}`} onKeyDown={(e) => e.key === "Enter" && nav(`/characters/${r.id}`)}>
            <circle cx={x} cy={y} r={28} fill="var(--bg2)" stroke={o?.accent ?? "var(--gold)"} />
            <text x={x} y={y - 2} textAnchor="middle" fill="var(--fg)" fontSize="10.5">{o?.name.split(" ")[0]}</text>
            <text x={x} y={y + 11} textAnchor="middle" fill="var(--muted)" fontSize="7.5">{r.rel.slice(0, 22)}</text>
          </g>
        );
      })}
    </svg>
  );
}

export function CharacterPage() {
  const { id = "" } = useParams();
  const c = CHAR_MAP[id];
  const s = useStore();
  const nav = useNavigate();
  const [tab, setTab] = useState<(typeof TABS)[number]>("Overview");
  const [showReveal, setShowReveal] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const touch = useRef(0);
  useEffect(() => {
    setTab("Overview");
    if (c && !s.revealed.includes(c.id)) { setShowReveal(true); s.markRevealed(c.id); } else setShowReveal(false);
    return () => { window.speechSynthesis?.cancel(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
  if (!c) return <Section><p className="pt-32">No such character. <Link to="/characters" className="text-gold">Back to the people</Link></p></Section>;
  const vis = CHARACTERS.filter((x) => !hidden.has(x.id));
  const i = vis.findIndex((x) => x.id === c.id);
  const nextC = vis[(i + 1) % vis.length], prevC = vis[(i - 1 + vis.length) % vis.length];
  const chapters = PARVAS.filter((p) => p.chars.includes(c.id));
  const weapons = WEAPONS.filter((w) => w.owner === c.id);
  const places = PLACES.filter((p) => p.chars.includes(c.id));
  const saved = s.bookmarks.includes(c.id);
  const Block = ({ title, items }: { title: string; items?: string[] }) => items?.length ? <div className="mb-6"><h3 className="mb-2 text-sm uppercase tracking-widest" style={{ color: c.accent }}>{title}</h3><ul className="space-y-1.5">{items.map((x) => <li key={x} className="serif text-xl">◆ {x}</li>)}</ul></div> : null;

  return (
    <div style={{ ["--accent" as string]: c.accent }} onTouchStart={(e) => { touch.current = e.touches[0].clientX; }} onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 90) nav(`/characters/${(d < 0 ? nextC : prevC).id}`); }}>
      <AnimatePresence>{showReveal && <RevealSequence c={c} done={() => setShowReveal(false)} />}</AnimatePresence>
      <header className="relative overflow-hidden pt-28">
        <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at 70% 30%, ${c.accent}40, transparent 60%), linear-gradient(var(--bg2), var(--bg))` }} />
        <Particles count={30} color={rgb(c.accent)} />
        <div className="relative mx-auto grid max-w-6xl items-end gap-8 px-5 pb-10 md:grid-cols-[18rem_1fr]">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}><Portrait c={c} className="w-full max-w-xs rounded-xl shadow-2xl" /></motion.div>
          <div>
            <p className="text-xs uppercase tracking-[0.4em]" style={{ color: c.accent }}>{c.faction}{c.hero ? " · Hero dossier" : ""}</p>
            <h1 className="mt-2 text-5xl sm:text-7xl" style={{ color: "var(--fg)" }}>{c.name} <span className="dev text-4xl sm:text-6xl" style={{ color: c.accent }}>{c.dev}</span></h1>
            <p className="mt-2 text-muted">{c.iast} · {c.hi} · {c.te}</p>
            <p className="mt-1 text-sm text-muted">{c.epithets.join(" · ")}</p>
            <p className="serif mt-4 max-w-2xl text-3xl italic">{c.trait}</p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <button onClick={() => { if (speaking) { window.speechSynthesis.cancel(); setSpeaking(false); } else { setSpeaking(true); speak(c.summary, "en-IN", 0.95, { onEnd: () => setSpeaking(false) }); } }} className="rounded-full px-4 py-2 font-semibold text-[#101028]" style={{ background: c.accent }}>{speaking ? "❚❚ Stop" : "🎧 Hear their story"}</button>
              <button onClick={() => s.toggleBookmark(c.id)} className="rounded-full border border-line px-4 py-2">{saved ? "★ In your Codex" : "☆ Add to Codex"}</button>
              <button onClick={() => setShowReveal(true)} className="rounded-full border border-line px-4 py-2">↻ Replay reveal</button>
              <Link to={`/compare?a=${c.id}`} className="rounded-full border border-line px-4 py-2">⚖ Compare</Link>
            </div>
          </div>
        </div>
      </header>

      <div className="glass sticky top-12 z-30 border-x-0">
        <div className="hscroll mx-auto flex max-w-6xl gap-1 overflow-x-auto px-3 py-2" role="tablist" aria-label="Dossier sections">
          <span className="mr-2 hidden shrink-0 items-center gap-2 pr-3 text-sm font-semibold md:flex"><SymIcon sym={c.sym} size={20} color={c.accent} />{c.name}</span>
          {TABS.map((t) => <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className="shrink-0 rounded-full px-3 py-1.5 text-sm transition" style={tab === t ? { background: c.accent, color: "#101028" } : { color: "var(--muted)" }}>{t}</button>)}
        </div>
      </div>

      <Section className="min-h-[50vh]">
        <motion.div key={tab} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          {tab === "Overview" && (
            <div className="grid gap-10 md:grid-cols-[1.6fr_1fr]">
              <div><p className="serif text-2xl leading-relaxed"><RichText text={c.summary} /></p><h3 className="mt-8 text-sm uppercase tracking-widest" style={{ color: c.accent }}>Role in the epic</h3><p className="serif mt-2 text-xl text-fg/90"><RichText text={c.role} /></p>{c.appearance && <><h3 className="mt-8 text-sm uppercase tracking-widest" style={{ color: c.accent }}>Appearance</h3><p className="serif mt-2 text-xl text-fg/90">{c.appearance}</p></>}</div>
              <div className="glass h-fit rounded-2xl p-5 text-sm">
                <p className="text-xs uppercase tracking-widest" style={{ color: c.accent }}>Name</p><p className="mt-1 text-muted">{c.meaning || "—"}</p>
                <Block title="Virtues" items={c.virtues} /><Block title="Flaws" items={c.flaws} />
                <div className="mt-2 flex gap-2"><button className="rounded-full border border-line px-3 py-1" onClick={() => speak(c.hi || c.name, "hi-IN", 0.75)}>🔊 Pronounce</button></div>
              </div>
            </div>
          )}
          {tab === "Origins" && <div className="max-w-3xl"><p className="serif text-2xl leading-relaxed">{c.birth}</p><h3 className="mt-8 mb-3 text-sm uppercase tracking-widest" style={{ color: c.accent }}>Family</h3><ul className="serif space-y-1 text-xl">{c.family.map((f) => <li key={f}>◆ {f}</li>)}</ul></div>}
          {tab === "Life story" && (c.events?.length ? <ol className="relative max-w-3xl space-y-8 border-l-2 pl-8" style={{ borderColor: c.accent }}>{c.events.map((e) => <li key={e.title} className="relative"><span className="absolute -left-[2.55rem] top-1 h-4 w-4 rounded-full" style={{ background: c.accent }} /><p className="text-xs uppercase tracking-widest text-muted">{getParva(e.parva)?.name}</p><h3 className="text-2xl">{e.title}</h3><p className="serif text-xl text-fg/90">{e.text}</p><Link to={`/story/${e.parva}`} className="text-sm" style={{ color: c.accent }}>Read the chapter →</Link></li>)}</ol> : <p className="serif max-w-3xl text-2xl">{c.summary}</p>)}
          {tab === "Powers & weapons" && <div className="grid gap-8 md:grid-cols-2"><div><Block title="Powers" items={c.powers} /><Block title="Weapons" items={c.weapons} />{!c.powers && !c.weapons && <p className="text-muted">No special powers recorded in the text for this figure.</p>}</div><div>{weapons.length > 0 && <><h3 className="mb-3 text-sm uppercase tracking-widest" style={{ color: c.accent }}>In the Armory</h3>{weapons.map((w) => <Link key={w.id} to={`/armory?w=${w.id}`} className="glass mb-2 flex items-center gap-3 rounded-xl p-3"><SymIcon sym={w.sym} size={36} color={c.accent} /><span><b>{w.name}</b><span className="block text-sm text-muted">{w.power}</span></span></Link>)}</>}</div></div>}
          {tab === "Skills" && (c.skills ? <div className="grid items-center gap-8 md:grid-cols-2"><Radar data={c.skills} color={c.accent} /><div><p className="serif text-xl">Six qualities scored 0-10 from the character's conduct in the text.</p><ul className="mt-4 space-y-1 text-sm">{Object.entries(c.skills).map(([k, v]) => <li key={k} className="flex justify-between border-b border-line/50 py-1"><span>{k}</span><b>{v}/10</b></li>)}</ul><p className="mt-4 rounded-lg border border-line p-3 text-sm text-muted"><b className="text-gold">Interpretive:</b> these scores are editorial judgement, not canonical data.</p></div></div> : <p className="text-muted">Skill radar is provided for the principal figures. This is an interpretive feature, so it is left blank where the text gives too little evidence.</p>)}
          {tab === "Boons & vows" && <div className="max-w-3xl"><Block title="Boons and curses" items={c.boons} /><Block title="Vows" items={c.vows} />{!c.boons && !c.vows && <p className="text-muted">No notable boon, curse or vow is attached to this figure in the main text.</p>}</div>}
          {tab === "In the war" && <div className="max-w-3xl"><p className="serif text-2xl leading-relaxed">{c.war ?? "This figure's wartime role is covered in the chapters below."}</p><div className="mt-8 flex flex-wrap gap-2">{chapters.map((p) => <Link key={p.id} to={`/story/${p.id}`} className="rounded-full border border-line px-3 py-1 text-sm hover:border-gold">{p.name}</Link>)}</div></div>}
          {tab === "Relationships" && <div className="grid gap-8 md:grid-cols-2"><RelGraph c={c} /><ul className="space-y-3">{(c.relations ?? []).map((r) => <li key={r.id} className="glass rounded-xl p-4"><Link to={`/characters/${r.id}`} className="text-xl" style={{ color: c.accent }}>{CHAR_MAP[r.id]?.name}</Link><p className="text-sm">{r.rel}</p>{r.note && <p className="text-sm text-muted">{r.note}</p>}</li>)}</ul></div>}
          {tab === "Key moments" && <div className="grid gap-4 md:grid-cols-2">{chapters.map((p) => <Link key={p.id} to={`/story/${p.id}`} className="glass rounded-2xl p-5 transition hover:border-gold"><p className="text-xs uppercase tracking-widest text-muted">{p.name}</p><h3 className="text-xl">{p.moment.title}</h3><p className="serif text-lg text-fg/80">{p.moment.text}</p></Link>)}</div>}
          {tab === "Words" && <div className="max-w-3xl">{c.words ? <blockquote className="serif border-l-4 pl-6 text-3xl italic" style={{ borderColor: c.accent }}>{c.words}</blockquote> : <p className="text-muted">No short quotation is included here. Where words are given, they are paraphrased or from public-domain translations (under 25 words, attributed).</p>}</div>}
          {tab === "Death & legacy" && <div className="grid max-w-4xl gap-8 md:grid-cols-2"><div><h3 className="mb-2 text-sm uppercase tracking-widest" style={{ color: c.accent }}>Death or end</h3><p className="serif text-xl">{c.death}</p></div><div><h3 className="mb-2 text-sm uppercase tracking-widest" style={{ color: c.accent }}>Legacy</h3><p className="serif text-xl">{c.legacy}</p></div></div>}
          {tab === "Dharma lens" && <p className="serif gold-text max-w-3xl text-4xl italic leading-snug">{c.dharma}</p>}
          {tab === "Facts vs traditions" && <div className="max-w-3xl space-y-4">{(c.facts ?? [{ claim: c.summary.split(". ")[0] + ".", status: "Text" as const, note: "Based on the main narrative line." }]).map((f) => <div key={f.claim} className="glass rounded-xl p-4"><Badge status={f.status} /><p className="serif mt-2 text-xl">{f.claim}</p><p className="text-sm text-muted">{f.note}</p></div>)}<p className="text-sm text-muted">Legend: Text = BORI critical edition; Tradition = widely told, not in the critical line; Later retelling = Puranic, regional or modern; Scholarly view = interpretation.</p></div>}
          {tab === "Sources" && <ul className="serif max-w-3xl space-y-2 text-xl"><li>◆ The Mahabharata, BORI Critical Edition (Sukthankar, Belvalkar, Vaidya et al., 1933-66)</li><li>◆ K. M. Ganguli's English translation (1883-96), public domain</li>{(c.events ?? []).map((e) => <li key={e.title}>◆ {getParva(e.parva)?.name}: {e.title}</li>)}{places.length > 0 && <li>◆ Related places: {places.map((p) => p.name).join(", ")}</li>}</ul>}
        </motion.div>
      </Section>

      <Section className="grid gap-4 sm:grid-cols-2">
        <Link to={`/characters/${prevC.id}`} className="glass rounded-2xl p-5"><p className="text-xs uppercase tracking-widest text-muted">← Previous</p><p className="text-xl">{prevC.name}</p></Link>
        <Link to={`/characters/${nextC.id}`} className="glass rounded-2xl p-5 text-right"><p className="text-xs uppercase tracking-widest" style={{ color: nextC.accent }}>Next →</p><p className="text-xl">{nextC.name}</p><p className="mt-1 text-xs text-muted sm:hidden">Swipe to move between characters</p></Link>
      </Section>
    </div>
  );
}

export function Compare() {
  const [sp, setSp] = useSearchParams();
  const a = CHAR_MAP[sp.get("a") ?? "karna"] ?? CHAR_MAP.karna;
  const b = CHAR_MAP[sp.get("b") ?? (a.id === "arjuna" ? "karna" : "arjuna")] ?? CHAR_MAP.arjuna;
  const pool = CHARACTERS.filter((c) => c.skills);
  const shared = PARVAS.filter((p) => p.chars.includes(a.id) && p.chars.includes(b.id));
  const presets = [["karna", "arjuna"], ["bhishma", "drona"], ["duryodhana", "yudhishthira"], ["bhima", "arjuna"]];
  const set = (k: string, v: string) => { const n = new URLSearchParams(sp); n.set(k, v); setSp(n, { replace: true }); };
  const Col = ({ c }: { c: Character }) => (
    <div className="glass rounded-2xl p-5"><Link to={`/characters/${c.id}`}><Portrait c={c} className="mx-auto w-40 rounded-lg" /></Link><h2 className="mt-3 text-center text-2xl" style={{ color: c.accent }}>{c.name}</h2><p className="serif mt-3 text-center italic">{c.trait}</p><dl className="mt-4 space-y-2 text-sm"><div><dt className="text-xs uppercase tracking-widest text-muted">Virtues</dt><dd>{c.virtues?.join(", ")}</dd></div><div><dt className="text-xs uppercase tracking-widest text-muted">Flaws</dt><dd>{c.flaws?.join(", ")}</dd></div><div><dt className="text-xs uppercase tracking-widest text-muted">Defining choice</dt><dd>{c.vows?.[0] ?? c.boons?.[0] ?? c.role}</dd></div><div><dt className="text-xs uppercase tracking-widest text-muted">End</dt><dd>{c.death}</dd></div></dl></div>
  );
  return (
    <>
      <PageHero title="Compare" kicker="Side by side" sub="Two lives, one overlaid radar, and the chapters where they meet." img="court" />
      <Section>
        <div className="mb-6 flex flex-wrap gap-2">{presets.map(([x, y]) => <button key={x + y} onClick={() => setSp({ a: x, b: y })} className="rounded-full border border-line px-4 py-1.5 text-sm hover:border-gold">{CHAR_MAP[x].name} vs {CHAR_MAP[y].name}</button>)}</div>
        <div className="mb-6 flex flex-wrap gap-4">
          <select value={a.id} onChange={(e) => set("a", e.target.value)} aria-label="First character" className="glass rounded-lg px-3 py-2">{pool.map((c) => <option className="text-black" key={c.id} value={c.id}>{c.name}</option>)}</select>
          <select value={b.id} onChange={(e) => set("b", e.target.value)} aria-label="Second character" className="glass rounded-lg px-3 py-2">{pool.map((c) => <option className="text-black" key={c.id} value={c.id}>{c.name}</option>)}</select>
        </div>
        <div className="grid items-start gap-6 md:grid-cols-[1fr_1fr_1fr]">
          <Col c={a} />
          <div className="glass rounded-2xl p-5 text-center"><Radar data={a.skills!} color={a.accent} data2={b.skills!} color2={b.accent} size={300} /><p className="mt-2 text-xs"><span style={{ color: a.accent }}>■ {a.name}</span> &nbsp; <span style={{ color: b.accent }}>■ {b.name}</span></p><p className="mt-3 text-xs text-muted">Interpretive scores.</p>
            <h3 className="mt-6 text-sm uppercase tracking-widest text-gold">Shared chapters</h3><ul className="mt-2 space-y-1 text-sm">{shared.map((p) => <li key={p.id}><Link className="hover:text-gold" to={`/story/${p.id}`}>{p.name}</Link></li>)}</ul></div>
          <Col c={b} />
        </div>
      </Section>
    </>
  );
}
