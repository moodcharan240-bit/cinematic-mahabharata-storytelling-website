import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { DILEMMAS, VANTAGES, QUIZ, PERSONA_Q, GITA } from "@/data/play";
import { CHAR_MAP } from "@/data/characters";
import { IMAGES, type ImgKey } from "@/data/images";
import { Img, PageHero, Particles, Portrait, Section, speak } from "@/components/ui";
import { useStore } from "@/lib/store";
import { startAmbient, stopAmbient, setMuted } from "@/lib/audio";

const TABS = ["Overview", "Dilemmas", "Vantage", "Scenes", "Persona", "Quiz", "Gita Chamber"] as const;
type Tab = (typeof TABS)[number];

const FEATURES: [string, string, string][] = [
  ["Ask Sanjaya", "the glowing eye, bottom right of every page", ""], ["Dharma Dilemmas", "Choose, then see what happened", "Dilemmas"], ["Choose Your Vantage", "One event, five pairs of eyes", "Vantage"],
  ["Relationship Constellation", "Every bond as a glowing web", "/dynasties"], ["Annotated Scenes", "Who is who, hotspot by hotspot", "Scenes"], ["Journey Mode", "Routes that draw themselves", "/map"],
  ["Gita Chamber", "Eighteen chapters in a calm room", "Gita Chamber"], ["Day-by-Day War Replay", "Cinematic War Mode", "/war"], ["Sanskrit Layer", "Hover any highlighted name in a chapter", "/story/adi"],
  ["Persona Quiz", "Which character are you?", "Persona"], ["Epic Quiz & Flashcards", "Three levels, linked explanations", "Quiz"], ["Compare Mode", "Karna vs Arjuna and more", "/compare"],
  ["Time Layers", "Epic, archaeology, modern", "/places/hastinapura"], ["Audio Documentary", "Lean back and listen", "/story"], ["Classroom Mode", "Printable chapters and questions", "/codex"],
];

function Dilemmas() {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const d = DILEMMAS[i];
  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">{DILEMMAS.map((x, n) => <button key={x.id} onClick={() => { setI(n); setPick(null); }} className={`rounded-full border px-3 py-1 text-sm ${n === i ? "border-gold text-gold" : "border-line text-muted"}`}>{x.title}</button>)}</div>
      <div className="glass ornament rounded-2xl p-7">
        <p className="text-xs uppercase tracking-widest text-gold">The crossroads</p>
        <p className="serif mt-2 text-3xl leading-snug">{d.setup}</p>
        <div className="mt-6 grid gap-3">{d.options.map((o, n) => (
          <button key={o.label} disabled={pick !== null} onClick={() => setPick(n)} className={`rounded-xl border p-4 text-left transition ${pick === n ? "border-gold bg-gold/15" : "border-line hover:border-gold"} ${pick !== null && pick !== n ? "opacity-50" : ""}`}><b>{o.label}</b>{pick === n && <span className="serif mt-1 block text-lg text-fg/85">{o.note}</span>}</button>
        ))}</div>
        <AnimatePresence>{pick !== null && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-8">
            <div className="gold-rule mb-5" /><p className="text-xs uppercase tracking-widest text-gold">What the epic tells us</p><p className="serif mt-2 text-2xl">{d.actual}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">{d.views.map((v) => <div key={v.who} className="rounded-xl border border-line p-4"><p className="text-xs uppercase tracking-widest text-muted">{v.who}</p><p className="serif text-lg">{v.text}</p></div>)}</div>
            <Link to={`/story/${d.parva}`} className="mt-5 inline-block text-gold">Read the chapter →</Link>
            <p className="mt-2 text-xs text-muted">The canonical outcome is never rewritten; your choice is a way into the question.</p>
          </motion.div>)}</AnimatePresence>
      </div>
    </div>
  );
}

function Vantage() {
  const [e, setE] = useState(0);
  const [w, setW] = useState(0);
  const ev = VANTAGES[e]; const v = ev.views[w] ?? ev.views[0];
  const c = Object.values(CHAR_MAP).find((x) => x.name === v.who);
  return (
    <div>
      <div className="mb-4 flex gap-2">{VANTAGES.map((x, n) => <button key={x.id} onClick={() => { setE(n); setW(0); }} className={`rounded-full border px-4 py-1.5 text-sm ${n === e ? "border-gold text-gold" : "border-line text-muted"}`}>{x.title}</button>)}</div>
      <p className="mb-2 text-xs uppercase tracking-widest text-muted">Whose eyes?</p>
      <div className="mb-6 flex flex-wrap gap-2">{ev.views.map((x, n) => <button key={x.who} onClick={() => setW(n)} className={`rounded-full border px-4 py-1.5 text-sm ${n === w ? "border-gold bg-gold/20 text-gold" : "border-line"}`}>{x.who}</button>)}</div>
      <AnimatePresence mode="wait">
        <motion.div key={e + v.who} initial={{ opacity: 0, filter: "blur(8px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} exit={{ opacity: 0 }} className="glass relative grid gap-6 overflow-hidden rounded-2xl p-7 md:grid-cols-[12rem_1fr]">
          <div className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(circle at 10% 20%, ${c?.accent ?? "#e0b455"}33, transparent 60%)` }} />
          {c ? <Link to={`/characters/${c.id}`}><Portrait c={c} className="relative w-full max-w-[12rem] rounded-lg" /></Link> : <div />}
          <div className="relative"><p className="text-xs uppercase tracking-widest text-gold">{v.who} · tone: {v.tone}</p><p className="serif mt-3 text-3xl italic leading-snug">“{v.text}”</p><button onClick={() => speak(v.text, "en-IN", 0.9)} className="mt-4 text-sm text-muted">🔊 Hear it</button><p className="mt-4 text-xs text-muted">An imaginative first-person retelling, consistent with the text's events but not quoted from it.</p></div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

const SCENES: { id: string; title: string; img: ImgKey; spots: { x: number; y: number; c: string; text: string }[] }[] = [
  { id: "court", title: "The Kuru Court", img: "court", spots: [{ x: 22, y: 40, c: "bhishma", text: "The grandsire sits in the front rank and says nothing." }, { x: 48, y: 36, c: "dhritarashtra", text: "The blind king, who hears everything and sees none of it." }, { x: 70, y: 55, c: "shakuni", text: "The dice are in his hand." }, { x: 38, y: 62, c: "vidura", text: "The only voice that dares to protest." }, { x: 80, y: 38, c: "karna", text: "Seated with Duryodhana, silent and watchful." }] },
  { id: "war", title: "Kurukshetra at Dawn", img: "war", spots: [{ x: 26, y: 55, c: "yudhishthira", text: "The eldest Pandava in the centre of his army." }, { x: 70, y: 52, c: "bhishma", text: "The first commander of the Kauravas." }, { x: 50, y: 28, c: "sanjaya", text: "Far away in Hastinapura, he narrates what he sees." }] },
  { id: "gita", title: "The Chariot Between the Armies", img: "gita", spots: [{ x: 45, y: 55, c: "krishna", text: "The charioteer who has promised not to fight." }, { x: 58, y: 52, c: "arjuna", text: "The archer who has just put down his bow." }, { x: 30, y: 38, c: "hanuman", text: "Arjuna's banner bears the monkey." }] },
];
function Scenes() {
  const [s, setS] = useState(0);
  const [h, setH] = useState<number | null>(null);
  const sc = SCENES[s];
  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">{SCENES.map((x, n) => <button key={x.id} onClick={() => { setS(n); setH(null); }} className={`rounded-full border px-4 py-1.5 text-sm ${n === s ? "border-gold text-gold" : "border-line text-muted"}`}>{x.title}</button>)}</div>
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl ornament">
        <Img k={sc.img} className="h-full w-full" />
        {sc.spots.map((p, n) => (
          <button key={p.c} onMouseEnter={() => setH(n)} onClick={() => setH(n)} aria-label={`Who is this: ${CHAR_MAP[p.c].name}`} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
            <span className="absolute inset-0 rounded-full bg-gold/60" style={{ animation: "pulse-ring 2s infinite" }} /><span className="relative block h-6 w-6 rounded-full border-2 border-gold bg-bg/70" />
          </button>
        ))}
      </div>
      <div className="glass mt-4 min-h-[5rem] rounded-xl p-4" aria-live="polite">{h !== null ? <><Link to={`/characters/${sc.spots[h].c}`} className="text-xl text-gold">{CHAR_MAP[sc.spots[h].c].name} →</Link><p className="serif text-xl">{sc.spots[h].text}</p></> : <p className="text-muted">Hover or tap a glowing point to learn who is who.</p>}</div>
      <p className="mt-2 text-xs text-muted">Hotspots mark who is present in the scene according to the story; positions are interpretive, as the artwork is imaginative.</p>
    </div>
  );
}

function Persona() {
  const s = useStore();
  const [n, setN] = useState(0);
  const [tally, setTally] = useState<Record<string, number>>({});
  const res = s.persona && CHAR_MAP[s.persona];
  const shown = n >= PERSONA_Q.length ? res : null;
  const choose = (id: string) => {
    const t = { ...tally, [id]: (tally[id] ?? 0) + 1 };
    setTally(t);
    if (n + 1 >= PERSONA_Q.length) s.set({ persona: Object.entries(t).sort((a, b) => b[1] - a[1])[0][0] });
    setN(n + 1);
  };
  const share = () => {
    if (!res) return;
    const cv = document.createElement("canvas"); cv.width = 1000; cv.height = 560; const ctx = cv.getContext("2d")!;
    ctx.fillStyle = "#0a0b1e"; ctx.fillRect(0, 0, 1000, 560);
    const g = ctx.createRadialGradient(250, 280, 10, 250, 280, 400); g.addColorStop(0, res.accent + "88"); g.addColorStop(1, "transparent"); ctx.fillStyle = g; ctx.fillRect(0, 0, 1000, 560);
    ctx.strokeStyle = res.accent; ctx.lineWidth = 3; ctx.strokeRect(20, 20, 960, 520);
    ctx.fillStyle = "#e0b455"; ctx.font = "600 22px Cinzel, serif"; ctx.fillText("WHICH MAHABHARATA CHARACTER ARE YOU?", 60, 80);
    ctx.fillStyle = "#f3ead7"; ctx.font = "700 90px Cinzel, serif"; ctx.fillText(res.name, 60, 220);
    ctx.font = "italic 38px 'Cormorant Garamond', Georgia, serif"; ctx.fillStyle = res.accent; ctx.fillText(res.trait, 60, 290, 880);
    ctx.fillStyle = "#f3ead7"; ctx.font = "30px 'Cormorant Garamond', Georgia, serif"; ctx.fillText(res.dharma.slice(0, 80), 60, 380, 880); ctx.fillText(res.dharma.slice(80, 160), 60, 420, 880);
    ctx.fillStyle = "#e0b455"; ctx.font = "600 18px Cinzel, serif"; ctx.fillText("MAHABHARATA UNIVERSE", 60, 505);
    const a = document.createElement("a"); a.download = "my-mahabharata-character.png"; a.href = cv.toDataURL(); a.click();
  };
  if (shown) return (
    <div className="glass ornament mx-auto max-w-2xl rounded-2xl p-8 text-center">
      <p className="text-xs uppercase tracking-widest text-gold">Your character</p><Portrait c={shown} className="mx-auto mt-4 w-44 rounded-lg" /><h2 className="mt-4 text-4xl" style={{ color: shown.accent }}>{shown.name}</h2><p className="serif mt-2 text-2xl italic">{shown.trait}</p><p className="serif mt-4 text-xl text-fg/85">{shown.dharma}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3"><button onClick={share} className="rounded-full bg-gold px-5 py-2 font-semibold text-[#101028]">⬇ Share card</button><Link to={`/characters/${shown.id}`} className="rounded-full border border-line px-5 py-2">Open dossier</Link><button onClick={() => { setN(0); setTally({}); }} className="rounded-full border border-line px-5 py-2">Retake</button></div>
      <p className="mt-4 text-xs text-muted">Values-based and for reflection only: there are no wrong answers.</p>
    </div>
  );
  const q = PERSONA_Q[n];
  return (
    <div className="glass mx-auto max-w-2xl rounded-2xl p-8"><p className="text-xs uppercase tracking-widest text-gold">Question {n + 1} / {PERSONA_Q.length}</p><h2 className="serif mt-2 text-3xl">{q.q}</h2><div className="mt-5 grid gap-3">{q.o.map(([t, id]) => <button key={t} onClick={() => choose(id)} className="rounded-xl border border-line px-4 py-3 text-left hover:border-gold">{t}</button>)}</div>{res && n === 0 && <p className="mt-4 text-sm text-muted">Last result: {res.name}</p>}</div>
  );
}

function Quiz() {
  const s = useStore();
  const [level, setLevel] = useState<number | null>(null);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [cards, setCards] = useState(false);
  const [flip, setFlip] = useState(false);
  const [ci, setCi] = useState(0);
  const set = useMemo(() => (level ? [...QUIZ].sort((a, b) => (a.q.length * 7 + level) % 11 - (b.q.length * 7 + level) % 11).slice(0, level) : []), [level]);
  if (cards) { const c = QUIZ[ci]; return (
    <div className="mx-auto max-w-xl text-center"><button onClick={() => setCards(false)} className="mb-4 text-sm text-muted">← Back to quiz</button>
      <button onClick={() => setFlip((f) => !f)} aria-label="Flip card" className="glass ornament flex min-h-[16rem] w-full items-center justify-center rounded-2xl p-8"><span className="serif text-3xl">{flip ? <>{c.options[c.a]}<span className="mt-3 block text-base text-muted">{c.why}</span></> : c.q}</span></button>
      <div className="mt-4 flex justify-between"><button onClick={() => { setCi((ci + QUIZ.length - 1) % QUIZ.length); setFlip(false); }} className="rounded-full border border-line px-4 py-1.5">← Prev</button><span className="text-sm text-muted">{ci + 1}/{QUIZ.length}</span><button onClick={() => { setCi((ci + 1) % QUIZ.length); setFlip(false); }} className="rounded-full border border-line px-4 py-1.5">Next →</button></div></div>); }
  if (!level) return <div className="mx-auto max-w-xl text-center"><h2 className="text-3xl">Epic Quiz</h2><p className="serif mt-2 text-xl text-muted">Best score: {s.quizBest}</p><div className="mt-6 grid gap-3">{([["Pilgrim", 5], ["Warrior", 10], ["Acharya", 15]] as const).map(([n, k]) => <button key={n} onClick={() => { setLevel(k); setI(0); setScore(0); setPick(null); }} className="glass rounded-xl p-4 hover:border-gold">{n} <span className="text-muted">· {k} questions</span></button>)}<button onClick={() => setCards(true)} className="rounded-xl border border-line p-4 hover:border-gold">🃏 Flashcards</button></div></div>;
  if (i >= set.length) return <div className="glass mx-auto max-w-xl rounded-2xl p-8 text-center"><h2 className="text-3xl">You scored {score} / {set.length}</h2><p className="serif mt-2 text-xl text-muted">{score === set.length ? "Sanjaya himself would be impressed." : "Every chapter you read adds sight."}</p><button onClick={() => { setLevel(null); }} className="mt-6 rounded-full bg-gold px-5 py-2 font-semibold text-[#101028]">Play again</button></div>;
  const q = set[i];
  return (
    <div className="glass mx-auto max-w-2xl rounded-2xl p-8"><p className="text-xs uppercase tracking-widest text-gold">{i + 1} / {set.length} · score {score}</p><h2 className="serif mt-2 text-3xl">{q.q}</h2>
      <div className="mt-5 grid gap-2">{q.options.map((o, n) => <button key={o} disabled={pick !== null} onClick={() => { setPick(n); if (n === q.a) setScore((x) => x + 1); }} className={`rounded-xl border px-4 py-2 text-left ${pick === null ? "border-line hover:border-gold" : n === q.a ? "border-green-400 bg-green-400/10" : n === pick ? "border-red-400 bg-red-400/10" : "border-line opacity-50"}`}>{o}</button>)}</div>
      {pick !== null && <div className="mt-4"><p className="serif text-xl">{q.why} <Link to={`/story/${q.parva}`} className="text-gold underline">Chapter →</Link></p><button onClick={() => { const last = i + 1 >= set.length; if (last) { const final = score; if (final > s.quizBest) s.set({ quizBest: final }); s.unlock("quizzer"); } setI(i + 1); setPick(null); }} className="mt-4 rounded-full bg-gold px-5 py-2 font-semibold text-[#101028]">{i + 1 >= set.length ? "Finish" : "Next"}</button></div>}
    </div>
  );
}

function Gita() {
  const [c, setC] = useState(0);
  const [amb, setAmb] = useState(false);
  const g = GITA[c];
  const sound = useStore((s) => s.sound);
  return (
    <div className="relative overflow-hidden rounded-2xl ornament">
      <Img k="gita" ken className="absolute inset-0 h-full w-full" /><div className="absolute inset-0 bg-bg/70" /><Particles count={30} color="255,225,160" />
      <div className="relative grid gap-6 p-6 md:grid-cols-[16rem_1fr] md:p-10">
        <ol className="max-h-[26rem] space-y-1 overflow-auto pr-2 text-sm" aria-label="Gita chapters">{GITA.map((x, n) => <li key={x[0]}><button onClick={() => setC(n)} aria-current={n === c} className={`w-full rounded-lg px-3 py-2 text-left ${n === c ? "bg-gold/25 text-gold" : "text-muted hover:text-fg"}`}>{n + 1}. {x[0]}</button></li>)}</ol>
        <motion.div key={c} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Chapter {c + 1} of 18</p><h2 className="gold-text mt-2 text-4xl">{g[0]}</h2>
          <p className="serif mt-4 text-2xl"><b className="font-sans text-xs uppercase tracking-widest text-muted">Theme · </b>{g[1]}</p>
          <blockquote className="serif mt-5 border-l-4 border-gold pl-5 text-3xl italic">{g[2]}</blockquote>
          <p className="serif mt-5 text-2xl"><b className="font-sans text-xs uppercase tracking-widest text-muted">Relevance today · </b>{g[3]}</p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm"><button onClick={() => speak(`${g[0]}. ${g[1]} ${g[2]} ${g[3]}`, "en-IN", 0.85)} className="rounded-full border border-line px-4 py-2">🔊 Read aloud</button>
            <button onClick={() => { const n = !amb; setAmb(n); if (n) { setMuted(false); startAmbient(); } else { stopAmbient(); if (!sound) setMuted(true); } }} aria-pressed={amb} className="rounded-full border border-line px-4 py-2">{amb ? "🔇 Silence ambience" : "🎶 Ambient mode"}</button></div>
          <p className="mt-4 text-xs text-muted">Paraphrased in original words; the Gita has 700 verses (BORI Bhishma Parva 23-40). Verse-level quotations are deliberately omitted.</p>
        </motion.div>
      </div>
    </div>
  );
}

export default function Play() {
  const [tab, setTab] = useState<Tab>("Overview");
  const go = (t: string) => { if ((TABS as readonly string[]).includes(t)) { setTab(t as Tab); window.scrollTo({ top: 420, behavior: "smooth" }); } };
  return (
    <>
      <PageHero title="Play" kicker="Reflect · Choose · Remember" sub="Moral crossroads, borrowed eyes, quizzes and a quiet room for the Gita." img="arrows" pos="50% 60%" />
      <Section>
        <div className="hscroll mb-8 flex gap-2 overflow-x-auto" role="tablist">{TABS.map((t) => <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`shrink-0 rounded-full border px-4 py-2 text-sm ${tab === t ? "border-gold bg-gold/20 text-gold" : "border-line text-muted"}`}>{t}</button>)}</div>
        {tab === "Overview" && <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{FEATURES.map(([n, d, t]) => t.startsWith("/") ? <Link key={n} to={t} className="glass rounded-xl p-5 hover:border-gold"><h2 className="text-lg text-gold">{n}</h2><p className="serif text-lg">{d}</p></Link> : t ? <button key={n} onClick={() => go(t)} className="glass rounded-xl p-5 text-left hover:border-gold"><h2 className="text-lg text-gold">{n}</h2><p className="serif text-lg">{d}</p></button> : <div key={n} className="glass rounded-xl p-5"><h2 className="text-lg text-gold">{n}</h2><p className="serif text-lg">{d}</p></div>)}</div>}
        {tab === "Dilemmas" && <Dilemmas />}{tab === "Vantage" && <Vantage />}{tab === "Scenes" && <Scenes />}{tab === "Persona" && <Persona />}{tab === "Quiz" && <Quiz />}{tab === "Gita Chamber" && <Gita />}
      </Section>
    </>
  );
}
void IMAGES;
