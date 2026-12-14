import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { Img, Magnetic, Particles, Reveal, Tilt, Portrait, Mandala } from "@/components/ui";
import { useStore } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { conch, chime } from "@/lib/audio";
import { CHAR_MAP } from "@/data/characters";
import { QUIZ } from "@/data/play";
import { PARVAS } from "@/data/parvas";
import type { ImgKey } from "@/data/images";

function Diya({ x }: { x: string }) {
  return (
    <div className="absolute bottom-[6%]" style={{ left: x }} aria-hidden>
      <svg width="46" height="50" viewBox="0 0 46 50">
        <g className="flame"><path d="M23 4 C14 16 14 24 23 28 C32 24 32 16 23 4Z" fill="#ffb347" /><path d="M23 12 C19 18 19 22 23 25 C27 22 27 18 23 12Z" fill="#fff3b0" /></g>
        <path d="M3 32 Q23 54 43 32 Z" fill="#8a4b1c" stroke="#e0b455" />
      </svg>
      <div className="absolute -top-8 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-orange-400/25 blur-2xl" />
    </div>
  );
}

const PORTALS: { to: string; title: string; dev: string; text: string; img: ImgKey; pos: string }[] = [
  { to: "/story", title: "The Story", dev: "कथा", text: "Eighteen Parvas, told by firelight.", img: "hastinapura", pos: "50% 50%" },
  { to: "/characters", title: "The People", dev: "पात्र", text: "60+ dossiers with a cinematic reveal.", img: "gita", pos: "50% 40%" },
  { to: "/map", title: "The Map", dev: "मानचित्र", text: "Bharatavarsha, rivers, journeys, alliances.", img: "forest", pos: "30% 60%" },
  { to: "/dynasties", title: "Dynasties", dev: "वंश", text: "A living tree and a constellation.", img: "court", pos: "50% 50%" },
  { to: "/war", title: "The War", dev: "युद्ध", text: "Eighteen days at Kurukshetra.", img: "war", pos: "50% 50%" },
  { to: "/armory", title: "The Armory", dev: "अस्त्र", text: "Twenty-two divine arms.", img: "armory", pos: "50% 50%" },
  { to: "/places", title: "Places & Forts", dev: "स्थान", text: "Day to night, text to ruin.", img: "dwarka", pos: "50% 50%" },
  { to: "/life", title: "Ancient Life", dev: "जीवन", text: "Twelve rooms of a living world.", img: "life", pos: "50% 50%" },
  { to: "/play", title: "Play", dev: "क्रीड़ा", text: "Dilemmas, vantage, quizzes, the Gita.", img: "arrows", pos: "50% 60%" },
];

function Counter({ to, label }: { to: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => { const p = Math.min(1, (t - t0) / 1400); setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <div ref={ref} className="text-center"><p className="gold-text font-display text-5xl font-bold">{n}</p><p className="mt-1 text-xs uppercase tracking-[0.3em] text-muted">{label}</p></div>;
}

export default function Home() {
  const t = useT();
  const last = useStore((s) => s.lastChapter);
  const set = useStore((s) => s.set);
  const unlock = useStore((s) => s.unlock);
  const sound = useStore((s) => s.sound);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const ty = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const q = QUIZ[new Date().getDate() % QUIZ.length];
  const [pick, setPick] = useState<number | null>(null);
  const resume = PARVAS.find((p) => p.id === last);
  const featured = ["krishna", "arjuna", "karna", "draupadi", "bhishma", "duryodhana"].map((id) => CHAR_MAP[id]);

  return (
    <>
      <div ref={ref} className="relative h-screen min-h-[640px] overflow-hidden" onMouseMove={(e) => setMouse({ x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 })}>
        <motion.div style={{ y }} className="absolute inset-[-4%]">
          <div className="h-full w-full transition-transform duration-300 ease-out" style={{ transform: `translate(${mouse.x * -14}px, ${mouse.y * -10}px)` }}>
            <Img k="hero" ken eager className="h-full w-full" pos="50% 60%" />
          </div>
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg/70" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-orange-900/30 to-transparent" />
        <Particles count={80} />
        <Diya x="10%" /><Diya x="86%" /><Diya x="22%" />
        <motion.div style={{ y: ty }} className="relative z-10 flex h-full flex-col items-center justify-center px-5 text-center">
          <p className="ink text-xs uppercase tracking-[0.6em] text-gold" style={{ animationDelay: ".3s" }}>Mahabharata Universe</p>
          <h1 className="dev ink gold-text mt-4 text-[22vw] leading-none sm:text-[12rem]" style={{ animationDelay: ".6s", fontFamily: '"Tiro Devanagari Hindi", serif' }}>महाभारत</h1>
          <p className="serif ink mt-4 max-w-2xl text-2xl text-fg sm:text-3xl" style={{ animationDelay: "1.2s" }}>{t("tagline")}</p>
          <div className="ink mt-10 flex flex-wrap items-center justify-center gap-4" style={{ animationDelay: "1.8s" }}>
            <Magnetic><Link to="/story/prologue" className="block rounded-full bg-gold px-7 py-3 font-semibold text-[#101028] shadow-[0_0_40px_rgba(224,180,85,.5)]">{t("begin")}</Link></Magnetic>
            <Magnetic><Link to="/characters" className="glass block rounded-full px-7 py-3">{t("meet")}</Link></Magnetic>
            <Magnetic><Link to="/map" className="glass block rounded-full px-7 py-3">{t("explore")}</Link></Magnetic>
          </div>
          <button onClick={() => { if (!sound) { set({ sound: true }); import("@/lib/audio").then((a) => { a.setMuted(false); a.conch(); }); } else conch(); unlock("conch"); }} className="glass mt-8 rounded-full px-5 py-2 text-sm text-muted hover:text-gold" aria-label="Sound the conch">🐚 Sound the conch</button>
          {resume && <Link to={`/story/${resume.id}`} className="mt-4 text-sm text-gold underline-offset-4 hover:underline">↺ Resume: {resume.name}, {resume.title}</Link>}
        </motion.div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.4em] text-muted" aria-hidden>Scroll ↓</div>
      </div>

      <section className="mx-auto max-w-4xl px-5 py-24 text-center">
        <Reveal><Mandala size={90} className="mx-auto mb-8" /></Reveal>
        <Reveal><p className="serif text-3xl leading-snug sm:text-4xl">The river was low that evening, and the old king listened to it the way blind men listen to everything: closely, and with dread. Somewhere beyond the walls of Hastinapura, five brothers were learning that <em className="gold-text">a kingdom is not given, only borne.</em></p></Reveal>
      </section>

      <section aria-label="Hall of Worlds" className="py-10">
        <div className="mx-auto mb-8 max-w-6xl px-5"><p className="text-xs uppercase tracking-[0.4em] text-gold">The Hall of Worlds</p><h2 className="mt-2 text-3xl sm:text-5xl">Choose a door</h2></div>
        <div className="hscroll flex snap-x gap-5 overflow-x-auto px-5 pb-8 sm:px-[max(1.25rem,calc((100vw-72rem)/2))]">
          {PORTALS.map((p, i) => (
            <Reveal key={p.to} delay={i * 0.05} className="snap-start">
              <Tilt className="group h-[26rem] w-[17rem] shrink-0 overflow-hidden rounded-t-[8rem] rounded-b-2xl ornament sm:w-[19rem]">
                <Link to={p.to} onMouseEnter={chime} className="block h-full w-full">
                  <Img k={p.img} pos={p.pos} className="absolute inset-0 h-full w-full transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-[#f3ead7]">
                    <p className="dev text-3xl text-[#e0b455]">{p.dev}</p>
                    <h3 className="text-xl">{p.title}</h3>
                    <p className="mt-1 text-sm opacity-80">{p.text}</p>
                    <p className="mt-3 translate-y-2 text-xs uppercase tracking-widest text-[#e0b455] opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">Enter →</p>
                  </div>
                </Link>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-4xl grid-cols-2 gap-8 px-5 py-20 sm:grid-cols-4">
        <Counter to={18} label="Parvas" /><Counter to={62} label="Dossiers" /><Counter to={18} label="Days of war" /><Counter to={22} label="Divine arms" />
      </section>

      <section className="mx-auto max-w-6xl px-5 py-10">
        <p className="text-xs uppercase tracking-[0.4em] text-gold">Faces of the epic</p>
        <h2 className="mt-2 mb-8 text-3xl sm:text-4xl">Meet them</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {featured.map((c) => (
            <Reveal key={c.id}><Tilt glow={c.accent}><Link to={`/characters/${c.id}`} className="block overflow-hidden rounded-xl"><Portrait c={c} className="w-full" /></Link></Tilt></Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-5 py-20">
        <div className="glass ornament rounded-2xl p-8">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Today's Epic Question</p>
          <h3 className="serif mt-3 text-3xl">{q.q}</h3>
          <div className="mt-5 grid gap-2">
            {q.options.map((o, i) => (
              <button key={o} disabled={pick !== null} onClick={() => setPick(i)} className={`rounded-lg border px-4 py-2 text-left transition ${pick === null ? "border-line hover:border-gold" : i === q.a ? "border-green-400 bg-green-400/10" : i === pick ? "border-red-400 bg-red-400/10" : "border-line opacity-50"}`}>{o}</button>
            ))}
          </div>
          {pick !== null && <p className="serif mt-4 text-lg text-fg/90">{q.why} <Link className="text-gold underline" to={`/story/${q.parva}`}>Read the chapter →</Link></p>}
        </div>
      </section>
    </>
  );
}
