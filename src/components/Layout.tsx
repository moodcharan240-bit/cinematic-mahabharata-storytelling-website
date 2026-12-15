import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Lenis from "lenis";
import { useStore, ACHIEVEMENTS } from "@/lib/store";
import { useT, LANG_CODE } from "@/lib/i18n";
import { setMuted, setVolume, stopAmbient, conch, pluck } from "@/lib/audio";
import { search, askSanjaya, DOCS, type Mode, type Answer } from "@/lib/search";
import { CHAR_MAP } from "@/data/characters";
import { Mandala, Portrait, SymIcon, speak } from "./ui";

/* ───── Loader ───── */
const FACTS = [
  "The Mahabharata is roughly ten times the length of the Iliad and Odyssey combined.",
  "The Bhagavad Gita is a 700-verse episode inside the Bhishma Parva.",
  "The epic was first called Jaya, 'victory'.",
  "The critical edition took 47 years to complete (1919-1966).",
  "Eighteen akshauhinis fought eighteen days; the numbers are literary hyperbole.",
];
function Loader({ done }: { done: () => void }) {
  const [p, setP] = useState(0);
  const [f] = useState(() => FACTS[Math.floor(Math.random() * FACTS.length)]);
  useEffect(() => {
    const t = setInterval(() => setP((x) => Math.min(100, x + 4 + Math.random() * 6)), 60);
    return () => clearInterval(t);
  }, []);
  useEffect(() => { if (p >= 100) { const t = setTimeout(done, 350); return () => clearTimeout(t); } }, [p, done]);
  return (
    <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.8 }} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#07081a] text-[#f3ead7]">
      <div className="relative"><Mandala size={220} /><span className="absolute inset-0 flex items-center justify-center font-display text-2xl text-[#e0b455]">{Math.floor(p)}%</span></div>
      <p className="dev mt-8 text-4xl text-[#e0b455]">महाभारत</p>
      <p className="mt-2 text-xs uppercase tracking-[0.5em] opacity-70">Mahabharata Universe</p>
      <p className="serif mt-10 max-w-md px-6 text-center text-lg italic opacity-80">Did you know? {f}</p>
    </motion.div>
  );
}

/* ───── Cursor (diya) ───── */
function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const reduce = useStore((s) => s.reduceMotion);
  const [trail, setTrail] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || reduce) return;
    document.body.classList.add("has-cursor");
    let x = 0, y = 0, rx = 0, ry = 0, raf = 0;
    const mv = (e: MouseEvent) => {
      x = e.clientX; y = e.clientY;
      const t = e.target as HTMLElement;
      const interactive = !!t.closest?.("a,button,input,[role=button],.cursor-view");
      ring.current?.style.setProperty("--s", interactive ? "1.9" : "1");
      if (trail && Math.random() > 0.6) {
        const s = document.createElement("span");
        s.style.cssText = `position:fixed;left:${x - 10}px;top:${y - 10}px;width:20px;height:20px;border:1.5px solid #e0b455;border-radius:50%;pointer-events:none;z-index:9998;transition:all .8s;opacity:.9`;
        document.body.appendChild(s);
        requestAnimationFrame(() => { s.style.transform = "scale(2.5) rotate(90deg)"; s.style.opacity = "0"; });
        setTimeout(() => s.remove(), 800);
      }
    };
    const loop = () => {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
      if (dot.current) dot.current.style.transform = `translate(${x}px,${y}px)`;
      if (ring.current) ring.current.style.transform = `translate(${rx}px,${ry}px) scale(var(--s,1))`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    let buf = "";
    const key = (e: KeyboardEvent) => { buf = (buf + e.key.toLowerCase()).slice(-7); if (buf.endsWith("chakra")) setTrail((v) => !v); };
    window.addEventListener("mousemove", mv); window.addEventListener("keydown", key);
    return () => { document.body.classList.remove("has-cursor"); cancelAnimationFrame(raf); window.removeEventListener("mousemove", mv); window.removeEventListener("keydown", key); };
  }, [reduce, trail]);
  return (
    <div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[9999] hidden [@media(pointer:fine)]:block">
      <div ref={ring} className="absolute -left-4 -top-4 h-8 w-8 rounded-full border border-[#e0b455] transition-[width,height] duration-200" style={{ boxShadow: "0 0 18px rgba(224,180,85,.45)" }} />
      <div ref={dot} className="absolute -left-1.5 -top-2.5 h-3 w-2 rounded-[50%_50%_50%_50%/60%_60%_40%_40%] bg-[#ffd27a] flame" style={{ boxShadow: "0 0 12px 3px rgba(255,170,60,.8)" }} />
    </div>
  );
}

/* ───── Peek card ───── */
function Peek() {
  const id = useStore((s) => s.peek);
  const set = useStore((s) => s.set);
  const bm = useStore((s) => s.bookmarks);
  const toggle = useStore((s) => s.toggleBookmark);
  const lang = useStore((s) => s.lang);
  const c = id ? CHAR_MAP[id] : null;
  return (
    <AnimatePresence>
      {c && (
        <motion.div key={c.id} initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }} transition={{ type: "spring", damping: 24 }}
          className="glass fixed inset-x-3 bottom-3 z-[70] mx-auto flex max-w-xl gap-4 rounded-2xl p-4 shadow-2xl sm:bottom-6" role="dialog" aria-label={`${c.name} preview`}>
          <Portrait c={c} className="h-36 w-28 shrink-0 rounded-lg" />
          <div className="min-w-0 flex-1">
            <button onClick={() => set({ peek: null })} aria-label="Close" className="absolute right-3 top-2 text-2xl text-muted hover:text-fg">×</button>
            <p className="text-[10px] uppercase tracking-[0.3em]" style={{ color: c.accent }}>{c.faction}</p>
            <h3 className="text-xl font-bold">{c.name} <span className="dev text-lg text-gold">{c.dev}</span></h3>
            <p className="text-xs text-muted">{c.iast} · {lang === "hi" ? c.hi : lang === "te" ? c.te : c.epithets.slice(0, 3).join(", ")}</p>
            <p className="serif mt-1 text-lg italic leading-snug">{c.trait || c.role}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-sm">
              <Link to={`/characters/${c.id}`} onClick={() => set({ peek: null })} className="rounded-full bg-gold px-3 py-1 font-semibold text-[#101028]">Open dossier</Link>
              <button onClick={() => speak(c.hi || c.name, "hi-IN", 0.8)} className="rounded-full border border-line px-3 py-1" aria-label={`Hear pronunciation of ${c.name}`}>🔊 Say it</button>
              <button onClick={() => toggle(c.id)} className="rounded-full border border-line px-3 py-1">{bm.includes(c.id) ? "★ Saved" : "☆ Codex"}</button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ───── Command palette ───── */
function SearchPalette() {
  const open = useStore((s) => s.searchOpen);
  const set = useStore((s) => s.set);
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const nav = useNavigate();
  const results = useMemo(() => (q ? search(q, 9) : DOCS.filter((d) => d.type === "Chapter").slice(0, 6)), [q]);
  useEffect(() => { setI(0); }, [q]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); set({ searchOpen: !useStore.getState().searchOpen }); }
      if (e.key === "Escape") set({ searchOpen: false, peek: null, sanjayaOpen: false });
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [set]);
  const go = (href: string) => { set({ searchOpen: false }); setQ(""); nav(href); };
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center bg-black/60 p-4 pt-[12vh] backdrop-blur-sm" onClick={() => set({ searchOpen: false })}>
      <div className="glass w-full max-w-xl overflow-hidden rounded-2xl" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Search">
        <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search characters, chapters, places, weapons…  (try “Karna”, “bow”, “Dwarka”)"
          onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); setI((x) => Math.min(x + 1, results.length - 1)); } if (e.key === "ArrowUp") { e.preventDefault(); setI((x) => Math.max(x - 1, 0)); } if (e.key === "Enter" && results[i]) go(results[i].href); }}
          className="w-full border-b border-line bg-transparent px-5 py-4 text-lg outline-none placeholder:text-muted" aria-label="Search query" />
        <ul className="max-h-[50vh] overflow-auto p-2" role="listbox">
          {results.map((r, n) => (
            <li key={r.id} role="option" aria-selected={n === i}>
              <button onMouseEnter={() => setI(n)} onClick={() => go(r.href)} className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left ${n === i ? "bg-gold/20" : ""}`}>
                <span><span className="block">{r.title}</span><span className="block text-xs text-muted">{r.sub}</span></span>
                <span className="text-[10px] uppercase tracking-widest text-gold">{r.type}</span>
              </button>
            </li>
          ))}
          {!results.length && <li className="px-3 py-6 text-center text-muted">Nothing found. Try another name.</li>}
        </ul>
      </div>
    </div>
  );
}

/* ───── Ask Sanjaya ───── */
const SUGGEST = ["Why did Karna side with Duryodhana?", "How did Bhishma die?", "What is the Gita?", "Who killed Abhimanyu?", "संजय कौन थे?"];
function Sanjaya() {
  const open = useStore((s) => s.sanjayaOpen);
  const set = useStore((s) => s.set);
  const unlock = useStore((s) => s.unlock);
  const lang = useStore((s) => s.lang);
  const [mode, setMode] = useState<Mode>("story");
  const [q, setQ] = useState("");
  const [log, setLog] = useState<{ q: string; a: Answer }[]>([]);
  const t = useT();
  const ask = (text: string) => {
    if (!text.trim()) return;
    unlock("seer");
    setLog((l) => [...l, { q: text, a: askSanjaya(text, mode) }]);
    setQ("");
  };
  return (
    <>
      <button onClick={() => set({ sanjayaOpen: !open })} aria-label={t("ask")} title={t("ask")}
        className="fixed bottom-5 right-5 z-[65] flex h-14 w-14 items-center justify-center rounded-full border border-gold bg-bg2 shadow-[0_0_30px_rgba(224,180,85,.55)]">
        <span className="absolute inset-0 rounded-full border border-gold" style={{ animation: "pulse-ring 2.6s infinite" }} />
        <svg viewBox="0 0 40 40" width="30" height="30" fill="none" stroke="var(--gold)" strokeWidth="1.6"><path d="M3 20 C10 8 30 8 37 20 C30 32 10 32 3 20Z" /><circle cx="20" cy="20" r="6" /><circle cx="20" cy="20" r="2" fill="var(--gold)" /></svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }} className="glass fixed bottom-24 right-3 z-[66] flex max-h-[72vh] w-[min(94vw,26rem)] flex-col rounded-2xl shadow-2xl" role="dialog" aria-label="Ask Sanjaya">
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <div><h3 className="text-lg text-gold">{t("ask")}</h3><p className="text-[11px] text-muted">Answers come only from this site's own pages.</p></div>
              <button onClick={() => set({ sanjayaOpen: false })} aria-label="Close" className="text-2xl text-muted">×</button>
            </div>
            <div className="flex gap-1 px-3 pt-3 text-xs" role="tablist">
              {([["story", "Tell it as a story"], ["simple", "Explain simply"], ["scholar", "Scholarly view"]] as [Mode, string][]).map(([m, l]) => (
                <button key={m} role="tab" aria-selected={mode === m} onClick={() => setMode(m)} className={`rounded-full border px-3 py-1 ${mode === m ? "border-gold bg-gold/20 text-gold" : "border-line text-muted"}`}>{l}</button>
              ))}
            </div>
            <div className="flex-1 space-y-4 overflow-auto p-4 text-sm">
              {!log.length && <div className="space-y-2"><p className="serif text-lg italic text-fg/80">I saw the field from first light to last. Ask, and I will tell you what is written here.</p>{SUGGEST.map((s) => <button key={s} onClick={() => ask(s)} className="block w-full rounded-lg border border-line px-3 py-2 text-left text-muted hover:text-fg">{s}</button>)}</div>}
              {log.map((e, n) => (
                <div key={n} className="space-y-2">
                  <p className="text-right text-muted">{e.q}</p>
                  <div className="rounded-xl bg-bg2/70 p-3">
                    <p className="serif text-[1.05rem] leading-relaxed">{e.a.text}</p>
                    {e.a.cites.length > 0 && <p className="mt-2 flex flex-wrap gap-2 text-xs">{e.a.cites.map((c) => <Link key={c.href} to={c.href} onClick={() => set({ sanjayaOpen: false })} className="rounded-full border border-gold/60 px-2 py-0.5 text-gold">↗ {c.title}</Link>)}</p>}
                    <button className="mt-2 text-xs text-muted" onClick={() => speak(e.a.text, LANG_CODE[lang], 0.95)}>🔊 Listen</button>
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); ask(q); }} className="flex gap-2 border-t border-line p-3">
              <input value={q} onChange={(e) => setQ(e.target.value)} maxLength={240} placeholder="Ask in English, हिन्दी or తెలుగు…" className="min-w-0 flex-1 rounded-lg border border-line bg-transparent px-3 py-2 outline-none" aria-label="Your question" />
              <button className="rounded-lg bg-gold px-4 font-semibold text-[#101028]">Ask</button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ───── Nav ───── */
const LINKS: [string, string][] = [["/story", "story"], ["/characters", "people"], ["/map", "map"], ["/dynasties", "dynasties"], ["/war", "war"], ["/armory", "armory"], ["/places", "places"], ["/life", "life"], ["/play", "play"], ["/codex", "codex"]];

function Nav() {
  const t = useT();
  const s = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [cfg, setCfg] = useState(false);
  const loc = useLocation();
  useEffect(() => { setMenu(false); setCfg(false); }, [loc.pathname]);
  useEffect(() => { const f = () => setScrolled(window.scrollY > 40); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  const toggleSound = () => {
    const next = !s.sound;
    s.set({ sound: next });
    setMuted(!next);
    if (next) { setVolume(s.volume); conch(); s.unlock("conch"); } else stopAmbient();
  };
  return (
    <>
      <nav aria-label="Primary" className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "glass py-2" : "py-4"}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4">
          <Link to="/" className="flex items-center gap-2" aria-label="Mahabharata Universe home">
            <SymIcon sym="chakra" size={28} color="var(--gold)" />
            <span className="hidden font-display text-sm tracking-[0.2em] sm:block"><span className="dev mr-2 text-lg text-gold">महाभारत</span>UNIVERSE</span>
          </Link>
          <ul className="hidden items-center gap-0.5 xl:flex">
            {LINKS.map(([to, k]) => (
              <li key={to}><NavLink to={to} className={({ isActive }) => `rounded-full px-3 py-1.5 text-[13px] tracking-wide transition ${isActive ? "bg-gold/20 text-gold" : "text-fg/80 hover:text-gold"}`}><span lang={s.lang}>{t(k)}</span></NavLink></li>
            ))}
          </ul>
          <div className="flex items-center gap-1.5">
            <button onClick={() => s.set({ searchOpen: true })} className="glass flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-muted" aria-label="Search (Ctrl K)">🔍 <span className="hidden sm:inline">{t("search")}</span><kbd className="hidden rounded border border-line px-1 sm:inline">⌘K</kbd></button>
            <button onClick={toggleSound} aria-pressed={s.sound} aria-label={s.sound ? "Mute sound" : "Enable sound"} className="glass flex h-9 w-9 items-center justify-center rounded-full">{s.sound ? "🔊" : "🔇"}</button>
            <button onClick={() => setCfg((v) => !v)} aria-expanded={cfg} aria-label="Display settings" className="glass flex h-9 w-9 items-center justify-center rounded-full">⚙</button>
            <button onClick={() => setMenu((v) => !v)} aria-expanded={menu} aria-label="Menu" className="glass flex h-9 w-9 items-center justify-center rounded-full xl:hidden">☰</button>
          </div>
        </div>
        <AnimatePresence>
          {cfg && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="glass absolute right-3 top-full mt-2 w-72 space-y-4 rounded-2xl p-4 text-sm">
              <div><p className="mb-1 text-xs uppercase tracking-widest text-muted">Theme</p>
                <div className="flex gap-2">{(["night", "parchment"] as const).map((th) => <button key={th} onClick={() => { s.set({ theme: th }); }} className={`flex-1 rounded-lg border px-3 py-1.5 ${s.theme === th ? "border-gold text-gold" : "border-line"}`}>{th === "night" ? "Night" : "Parchment"}</button>)}</div></div>
              <div><p className="mb-1 text-xs uppercase tracking-widest text-muted">Language</p>
                <div className="flex gap-2">{([["en", "English"], ["hi", "हिन्दी"], ["te", "తెలుగు"]] as const).map(([l, n]) => <button key={l} onClick={() => s.set({ lang: l })} aria-pressed={s.lang === l} className={`flex-1 rounded-lg border px-2 py-1.5 ${s.lang === l ? "border-gold text-gold" : "border-line"}`}><span lang={l}>{n}</span></button>)}</div></div>
              <div><p className="mb-1 text-xs uppercase tracking-widest text-muted">Reading size</p>
                <input type="range" min={0.9} max={1.4} step={0.05} value={s.fontScale} onChange={(e) => s.set({ fontScale: +e.target.value })} className="w-full accent-[var(--gold)]" aria-label="Reading size" /></div>
              <div><p className="mb-1 text-xs uppercase tracking-widest text-muted">Volume</p>
                <input type="range" min={0} max={1} step={0.05} value={s.volume} onChange={(e) => { s.set({ volume: +e.target.value }); setVolume(+e.target.value); }} className="w-full accent-[var(--gold)]" aria-label="Volume" /></div>
              <label className="flex items-center justify-between"><span>High contrast</span><input type="checkbox" checked={s.contrast} onChange={(e) => s.set({ contrast: e.target.checked })} /></label>
              <label className="flex items-center justify-between"><span>Reduce motion</span><input type="checkbox" checked={s.reduceMotion} onChange={(e) => s.set({ reduceMotion: e.target.checked })} /></label>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
      <AnimatePresence>
        {menu && (
          <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", damping: 28 }} className="glass fixed inset-x-0 bottom-0 z-[55] rounded-t-3xl p-6 pb-10 xl:hidden">
            <ul className="grid grid-cols-2 gap-3">{LINKS.map(([to, k]) => <li key={to}><NavLink to={to} className="block rounded-xl border border-line px-4 py-3 text-center">{t(k)}</NavLink></li>)}</ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Footer() {
  const [plucked, setPlucked] = useState(false);
  const unlock = useStore((s) => s.unlock);
  return (
    <footer className="relative mt-20 border-t border-line bg-bg2/60 px-5 py-14 text-center">
      <button aria-label="A bowstring. Pluck it." title="…" className="mx-auto mb-8 block w-full max-w-md" onClick={() => { pluck(130, 0.4); setPlucked(true); unlock("string"); setTimeout(() => setPlucked(false), 1500); }}>
        <svg viewBox="0 0 400 30" className="w-full"><path d={plucked ? "M0 15 Q200 40 400 15" : "M0 15 Q200 15 400 15"} stroke="var(--gold)" fill="none" strokeWidth="1.5" style={{ transition: "d .15s" }} className={plucked ? "" : ""} /></svg>
      </button>
      <p className="dev text-3xl text-gold">महाभारत</p>
      <p className="serif mt-2 text-xl italic text-muted">“What is found here may be found elsewhere; what is not here is nowhere.”</p>
      <p className="mt-6 flex flex-wrap justify-center gap-5 text-sm text-muted">
        <Link to="/credits" className="hover:text-gold">Image credits &amp; licences</Link><Link to="/about" className="hover:text-gold">About &amp; method</Link><Link to="/codex" className="hover:text-gold">Your Codex</Link><button onClick={() => window.print()} className="hover:text-gold">Print / Classroom</button>
      </p>
      <p className="mx-auto mt-6 max-w-2xl text-xs text-muted/80">Original prose following the BORI Critical Edition as backbone; later and regional tradition is labelled. Illustrations are AI-generated for this project in a classical miniature mood. Translations marked for native-speaker review. Progress is stored only on your device.</p>
    </footer>
  );
}

export default function Layout({ children }: { children: ReactNode }) {
  const loc = useLocation();
  const nav = useNavigate();
  const s = useStore();
  const [loading, setLoading] = useState(() => !sessionStorage.getItem("mu-loaded"));
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = s.theme;
    document.documentElement.dataset.contrast = s.contrast ? "high" : "normal";
    document.documentElement.dataset.reduce = String(s.reduceMotion);
    document.documentElement.style.setProperty("--font-scale", String(s.fontScale));
    // Long-form narration remains English; don't tell assistive technology that the whole page is Hindi/Telugu.
    document.documentElement.lang = "en";
    document.documentElement.dataset.uiLang = s.lang;
  }, [s.theme, s.contrast, s.reduceMotion, s.fontScale, s.lang]);

  useEffect(() => {
    if (s.reduceMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ duration: 1.1, smoothWheel: true });
    lenisRef.current = l;
    let raf = 0;
    const loop = (t: number) => { l.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); l.destroy(); lenisRef.current = null; };
  }, [s.reduceMotion]);

  useEffect(() => {
    if (loc.hash || loc.search.includes("noscroll")) return;
    window.scrollTo(0, 0);
    lenisRef.current?.scrollTo(0, { immediate: true });
    document.title = "Mahabharata Universe";
  }, [loc.pathname]);

  useEffect(() => {
    const seq = ["arrowup", "arrowup", "arrowdown", "arrowdown", "arrowleft", "arrowright", "arrowleft", "arrowright", "b", "a"];
    let i = 0;
    const k = (e: KeyboardEvent) => {
      i = e.key.toLowerCase() === seq[i] ? i + 1 : 0;
      if (i === seq.length) { i = 0; s.unlock("secret"); nav("/characters/barbarika"); }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [nav, s]);

  return (
    <>
      <AnimatePresence>{loading && <Loader done={() => { sessionStorage.setItem("mu-loaded", "1"); setLoading(false); }} />}</AnimatePresence>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[200] focus:rounded focus:bg-gold focus:px-3 focus:py-2 focus:text-black">Skip to content</a>
      <Cursor />
      <Nav />
      <main id="main">{children}</main>
      <Footer />
      <Peek />
      <SearchPalette />
      <Sanjaya />
      <Toasts />
    </>
  );
}

function Toasts() {
  const ach = useStore((s) => s.achievements);
  const [shown, setShown] = useState<string | null>(null);
  const prev = useRef(ach.length);
  useEffect(() => {
    if (ach.length > prev.current) { setShown(ach[ach.length - 1]); const t = setTimeout(() => setShown(null), 3500); prev.current = ach.length; return () => clearTimeout(t); }
    prev.current = ach.length;
  }, [ach]);
  return (
    <AnimatePresence>
      {shown && <motion.div initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }} role="status" className="glass fixed left-1/2 top-20 z-[80] -translate-x-1/2 rounded-full px-5 py-2 text-sm"><span className="text-gold">✦ Achievement</span> {ACHIEVEMENTS[shown]}</motion.div>}
    </AnimatePresence>
  );
}
