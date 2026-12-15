import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import { PARVAS, getParva } from "@/data/parvas";
import { QUICK_DRAFTS, TRANSLATION_DRAFT_STATUS } from "@/data/translation-drafts";
import { CHAR_MAP } from "@/data/characters";
import { PLACES, REGIONS } from "@/data/world";
import { IMAGES } from "@/data/images";
import { Img, PageHero, Particles, Portrait, Reveal, RichText, Section, speak } from "@/components/ui";
import { useStore } from "@/lib/store";
import { useT } from "@/lib/i18n";

export function StoryIndex() {
  const done = useStore((s) => s.done);
  const last = useStore((s) => s.lastChapter);
  const t = useT();
  const lang = useStore((s) => s.lang);
  return (
    <>
      <PageHero title={t("story")} kicker="The telling" sub="A prologue, eighteen books and an epilogue, told as a scroll. Narrated aloud, if you wish." img="hastinapura" />
      <Section>
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <Link to="/story/prologue?lean=1" onClick={() => sessionStorage.setItem("mu-lean", "1")} className="rounded-full bg-gold px-5 py-2 font-semibold text-[#101028]">🎬 Lean-back documentary mode</Link>
          {last && <Link to={`/story/${last}`} className="glass rounded-full px-5 py-2">↺ Resume: {getParva(last)?.name}</Link>}
          <span className="text-sm text-muted">{done.length} / {PARVAS.length} chapters read</span>
        </div>
        <div className="relative space-y-6 border-l border-line pl-6 sm:pl-10">
          {PARVAS.map((p) => (
            <Reveal key={p.id}>
              <Link to={`/story/${p.id}`} className="group relative grid overflow-hidden rounded-2xl ornament sm:grid-cols-[16rem_1fr]">
                <span className="absolute -left-[2.15rem] top-8 h-3 w-3 rounded-full border-2 border-gold sm:-left-[3.05rem]" style={{ background: done.includes(p.id) ? "var(--gold)" : "var(--bg)" }} />
                <div className="relative h-40 sm:h-full"><Img k={p.img} className="absolute inset-0 h-full w-full transition duration-700 group-hover:scale-110" /><div className="absolute inset-0" style={{ background: `linear-gradient(120deg, hsla(${p.hue},70%,30%,.5), transparent)` }} /></div>
                <div className="glass p-6">
                  <p className="text-xs uppercase tracking-[0.3em] text-gold">{p.n === 0 ? "Prologue" : p.n === 19 ? "Epilogue" : `Parva ${p.n}`} · {p.time}</p>
                  <h2 lang={lang} className="mt-1 text-2xl">{lang === "hi" ? p.hi : lang === "te" ? p.te : p.name} <span className="dev text-xl text-gold">{p.dev}</span></h2>
                  <p className="serif text-xl italic text-fg/90">{p.title}</p>
                  <p lang={lang} className="mt-2 text-sm text-muted">{(lang === "en" ? p.quick : QUICK_DRAFTS[p.id]?.[lang] ?? p.quick).slice(0, 190)}…</p>
                  {lang !== "en" && <p className="mt-1 text-[10px] text-gold/80">{TRANSLATION_DRAFT_STATUS}</p>}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}

type Depth = "epic" | "quick" | "scholar";

function ShareCard(p: { parvaId: string; title: string; text: string }) {
  const make = () => {
    const parva = getParva(p.parvaId)!;
    const cv = document.createElement("canvas");
    cv.width = 1200; cv.height = 630;
    const ctx = cv.getContext("2d")!;
    const im = new Image();
    im.onload = () => {
      const r = Math.max(1200 / im.width, 630 / im.height);
      ctx.drawImage(im, (1200 - im.width * r) / 2, (630 - im.height * r) / 2, im.width * r, im.height * r);
      const g = ctx.createLinearGradient(0, 0, 0, 630); g.addColorStop(0, "rgba(8,9,30,.45)"); g.addColorStop(1, "rgba(8,9,30,.92)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, 1200, 630);
      ctx.strokeStyle = "#e0b455"; ctx.lineWidth = 2; ctx.strokeRect(24, 24, 1152, 582);
      ctx.fillStyle = "#e0b455"; ctx.font = "600 22px Cinzel, serif"; ctx.fillText("MOMENT · " + parva.name.toUpperCase(), 70, 100);
      ctx.fillStyle = "#f3ead7"; ctx.font = "700 56px Cinzel, serif"; ctx.fillText(p.title, 70, 190);
      ctx.font = "italic 34px 'Cormorant Garamond', Georgia, serif";
      const words = p.text.split(" "); let line = "", y = 270;
      for (const w of words) { if (ctx.measureText(line + w).width > 1050) { ctx.fillText(line, 70, y); y += 46; line = ""; } line += w + " "; }
      ctx.fillText(line, 70, y);
      ctx.fillStyle = "#e0b455"; ctx.font = "600 20px Cinzel, serif"; ctx.fillText("MAHABHARATA UNIVERSE · Hear the epic. Meet the people. Walk the world.", 70, 575);
      const a = document.createElement("a"); a.download = `moment-${p.parvaId}.png`; a.href = cv.toDataURL("image/png"); a.click();
    };
    im.src = IMAGES[parva.img].src;
  };
  return <button onClick={make} className="rounded-full border border-line px-4 py-1.5 text-sm hover:border-gold">⬇ Share card</button>;
}

export function Chapter() {
  const { id = "prologue" } = useParams();
  const parva = getParva(id);
  const nav = useNavigate();
  const s = useStore();
  const [depth, setDepth] = useState<Depth>("epic");
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState(1);
  const [spoken, setSpoken] = useState<{ p: number; w: number }>({ p: -1, w: -1 });
  const [whos, setWhos] = useState(false);
  const stop = useRef<() => void>(() => {});
  const paraRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const { scrollYProgress } = useScroll();
  const thread = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const idx = PARVAS.findIndex((p) => p.id === id);
  const prev = PARVAS[idx - 1], next = PARVAS[idx + 1];
  const t = useT();

  const offsets = useMemo(() => {
    let o = 0;
    return (parva?.epic ?? []).map((p) => { const s0 = o; o += p.length + 1; return s0; });
  }, [parva]);

  const halt = useCallback(() => { stop.current(); stop.current = () => {}; setPlaying(false); setSpoken({ p: -1, w: -1 }); }, []);

  const play = useCallback((from = 0) => {
    if (!parva) return;
    const text = parva.epic.join(" ");
    const startAt = offsets[from] ?? 0;
    setPlaying(true);
    stop.current = speak(text.slice(startAt), "en-IN", rate, {
      onBoundary: (ci) => {
        const abs = ci + startAt;
        let p = offsets.findIndex((o, i) => abs >= o && abs < (offsets[i + 1] ?? Infinity));
        if (p < 0) p = 0;
        const local = abs - offsets[p];
        const words = parva.epic[p].slice(0, local).split(/\s+/).length - 1;
        setSpoken({ p, w: Math.max(0, words) });
        setActive(p);
        paraRefs.current[p]?.scrollIntoView({ behavior: "smooth", block: "center" });
      },
      onEnd: () => {
        setPlaying(false); setSpoken({ p: -1, w: -1 });
        s.markDone(parva.id);
        if (sessionStorage.getItem("mu-lean") && next) setTimeout(() => nav(`/story/${next.id}`), 1500);
      },
    });
  }, [parva, offsets, rate, next, nav, s]);

  useEffect(() => {
    if (!parva) return;
    s.set({ lastChapter: parva.id });
    s.unlock("first");
    setDepth("epic"); setActive(0); halt();
    const lean = sessionStorage.getItem("mu-lean");
    if (lean) { const tm = setTimeout(() => play(0), 1800); return () => { clearTimeout(tm); halt(); }; }
    return () => halt();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  // reading focus
  useEffect(() => {
    if (depth !== "epic") return;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)); }), { rootMargin: "-42% 0px -42% 0px" });
    paraRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [depth, parva]);

  useEffect(() => { if (depth === "scholar") s.unlock("scholar"); }, [depth]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!parva) return <Section><p className="pt-32">Chapter not found. <Link to="/story" className="text-gold">Back to the story</Link></p></Section>;
  const quickText = s.lang === "en" ? parva.quick : QUICK_DRAFTS[parva.id]?.[s.lang] ?? parva.quick;
  const place = PLACES.find((p) => p.id === parva.place);
  const label = parva.n === 0 ? "Prologue" : parva.n === 19 ? "Epilogue" : `Parva ${parva.n} of 18`;
  const moment = Math.min(1, parva.epic.length - 1);

  return (
    <>
      <motion.div style={{ scaleY: thread, transformOrigin: "top" }} className="fixed right-3 top-0 z-40 hidden h-screen w-[3px] bg-gradient-to-b from-gold to-saffron shadow-[0_0_12px_var(--gold)] sm:block" aria-hidden />
      <div className="fixed inset-0 -z-10" aria-hidden>
        <Img k={parva.img} ken className="h-full w-full" />
        <div className="absolute inset-0 transition-colors duration-700" style={{ background: `linear-gradient(180deg, hsla(${parva.hue},60%,12%,.55), hsla(${parva.hue},50%,6%,.9))`, mixBlendMode: "multiply" }} />
        <div className="absolute inset-0 bg-bg/60" />
        <Particles count={40} color={parva.hue > 150 && parva.hue < 280 ? "170,200,255" : "255,170,80"} />
      </div>

      <header className="relative flex min-h-screen flex-col items-center justify-center px-5 text-center">
        <p className="ink text-xs uppercase tracking-[0.5em] text-gold">{label}</p>
        <h1 className="dev ink gold-text mt-4 text-7xl sm:text-9xl" style={{ fontFamily: '"Tiro Devanagari Hindi", serif', animationDelay: ".3s" }}>{parva.dev}</h1>
        <h2 lang={s.lang} className="ink mt-2 text-2xl tracking-widest sm:text-4xl" style={{ animationDelay: ".7s" }}>{s.lang === "hi" ? parva.hi : s.lang === "te" ? parva.te : parva.name}</h2>
        <p className="serif ink mt-4 text-3xl italic text-fg/90 sm:text-5xl" style={{ animationDelay: "1.1s" }}>{parva.title}</p>
        <div className="ink mt-8 flex flex-wrap items-center justify-center gap-3 text-sm" style={{ animationDelay: "1.5s" }}>
          <span className="glass rounded-full px-4 py-1.5">⏳ {parva.time}</span>
          {place && <Link to={`/places/${place.id}`} className="glass rounded-full px-4 py-1.5 hover:border-gold">📍 {place.name}</Link>}
        </div>
        <div className="ink mt-6 flex -space-x-3" style={{ animationDelay: "1.8s" }}>
          {parva.chars.slice(0, 8).map((c) => CHAR_MAP[c] && (
            <button key={c} onClick={() => s.set({ peek: c })} title={CHAR_MAP[c].name} aria-label={`Peek ${CHAR_MAP[c].name}`} className="h-12 w-12 overflow-hidden rounded-full border-2 border-gold bg-bg2 transition hover:-translate-y-1"><Portrait c={CHAR_MAP[c]} className="h-[150%] w-full -translate-y-[8%] object-cover" /></button>
          ))}
        </div>
        <p className="absolute bottom-8 text-xs uppercase tracking-[0.4em] text-muted">Scroll to read ↓</p>
      </header>

      <div className="sticky top-14 z-30 mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-2 px-4 py-2">
        <div className="glass flex rounded-full p-1 text-sm" role="tablist" aria-label="Reading depth">
          {([["epic", "Epic Retelling"], ["quick", "Quick Summary"], ["scholar", "Scholar's Notes"]] as [Depth, string][]).map(([d, l]) => (
            <button key={d} role="tab" aria-selected={depth === d} onClick={() => setDepth(d)} className={`rounded-full px-3 py-1 transition ${depth === d ? "bg-gold text-[#101028]" : "text-muted"}`}>{l}</button>
          ))}
        </div>
        <div className="glass flex items-center gap-2 rounded-full px-2 py-1 text-sm">
          <button onClick={() => (playing ? halt() : play(active))} aria-label={playing ? "Pause narration" : "Start narration"} className="flex h-8 w-8 items-center justify-center rounded-full bg-gold text-[#101028]">{playing ? "❚❚" : "▶"}</button>
          <select value={rate} onChange={(e) => { setRate(+e.target.value); if (playing) { halt(); } }} aria-label="Narration speed" className="rounded bg-transparent text-xs"><option className="text-black" value={0.8}>0.8×</option><option className="text-black" value={1}>1×</option><option className="text-black" value={1.25}>1.25×</option></select>
          <button onClick={() => setWhos((v) => !v)} className="px-2 text-xs text-muted hover:text-gold" aria-expanded={whos}>Who's who</button>
        </div>
      </div>

      {whos && (
        <aside className="glass fixed right-4 top-32 z-40 max-h-[60vh] w-72 overflow-auto rounded-2xl p-4 text-sm" aria-label="Who's who in this chapter">
          <p className="mb-2 text-xs uppercase tracking-widest text-gold">In this chapter</p>
          {parva.chars.map((c) => CHAR_MAP[c] && <button key={c} onClick={() => s.set({ peek: c })} className="block w-full border-b border-line/50 py-2 text-left"><span className="font-semibold">{CHAR_MAP[c].name}</span><span className="block text-xs text-muted">{CHAR_MAP[c].role.slice(0, 80) || CHAR_MAP[c].trait}</span></button>)}
        </aside>
      )}

      <article className="relative mx-auto max-w-2xl px-5 py-24" aria-live="polite">
        {s.lang !== "en" && <p className="glass mb-8 rounded-xl px-4 py-3 text-sm text-muted" role="note">The full chapter narration is currently in English. The short Hindi and Telugu summaries are AI-assisted drafts awaiting native-speaker review.</p>}
        {playing && <p className="sr-only">Narration playing with synchronised highlighting</p>}
        {depth === "epic" && (
          <div className="space-y-[18vh]">
            {parva.epic.map((para, i) => (
              <div key={i}>
                <p ref={(el) => { paraRefs.current[i] = el; }} data-i={i} className={`read-line serif text-[1.55rem] leading-[1.7] sm:text-[1.8rem] ${active === i ? "active" : ""}`}>
                  {i === 0 && <span className="float-left mr-3 mt-1 font-display text-7xl leading-[0.8] text-gold">{para[0]}</span>}
                  {spoken.p === i ? (
                    para.split(" ").map((w, wi) => <span key={wi} className={wi === spoken.w ? "karaoke-on" : ""}>{wi === 0 && i === 0 ? w.slice(1) : w} </span>)
                  ) : <RichText text={i === 0 ? para.slice(1) : para} />}
                </p>
                {i === moment && (
                  <motion.aside initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-20%" }} transition={{ duration: 1.2 }} className="glass ornament mt-[14vh] rounded-2xl p-8 text-center">
                    <p className="text-xs uppercase tracking-[0.5em] text-gold">A Moment</p>
                    <h3 className="gold-text mt-3 text-3xl sm:text-4xl">{parva.moment.title}</h3>
                    <p className="serif mt-4 text-2xl italic">{parva.moment.text}</p>
                    <div className="gold-rule my-6" />
                    <p className="text-xs uppercase tracking-widest text-muted">Dharma question</p>
                    <p className="serif mt-1 text-xl">{parva.dharma}</p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                      <button onClick={() => s.saveMoment({ parva: parva.id, title: parva.moment.title, text: parva.moment.text })} className="rounded-full border border-line px-4 py-1.5 text-sm hover:border-gold">✦ Save to Codex</button>
                      <ShareCard parvaId={parva.id} title={parva.moment.title} text={parva.moment.text} />
                    </div>
                  </motion.aside>
                )}
              </div>
            ))}
          </div>
        )}
        {depth === "quick" && <div className="glass rounded-2xl p-8"><p className="text-xs uppercase tracking-[0.4em] text-gold">Quick summary</p>{s.lang !== "en" && <p className="mt-2 text-xs text-gold/80">{TRANSLATION_DRAFT_STATUS}</p>}<p lang={s.lang} className="serif mt-4 text-2xl leading-relaxed"><RichText text={quickText} /></p></div>}
        {depth === "scholar" && (
          <div className="glass rounded-2xl p-8"><p className="text-xs uppercase tracking-[0.4em] text-gold">Scholar's notes</p>
            <p className="serif mt-4 text-xl leading-relaxed">{parva.scholar}</p>
            <p className="mt-6 text-sm text-muted">Source standard: BORI Critical Edition (Sukthankar et al., 1933-66). Items from folk tradition or later retellings are labelled in the character dossiers.</p>
          </div>
        )}

        <div className="mt-[16vh] text-center">
          <div className="gold-rule mb-8" />
          <p className="text-xs uppercase tracking-[0.5em] text-gold">The question this chapter leaves</p>
          <p className="serif mt-4 text-3xl italic">{parva.dharma}</p>
          <button onClick={() => { s.markDone(parva.id); }} className="mt-8 rounded-full border border-gold px-5 py-2 text-gold">{s.done.includes(parva.id) ? "✓ Read" : "Mark as read"}</button>
        </div>
      </article>

      <MiniMap placeId={parva.place} />

      <Section className="grid gap-4 sm:grid-cols-2">
        {prev ? <Link to={`/story/${prev.id}`} className="glass rounded-2xl p-5"><p className="text-xs uppercase tracking-widest text-muted">← Previously</p><p className="text-lg">{prev.name}: {prev.title}</p></Link> : <span />}
        {next ? <Link to={`/story/${next.id}`} className="glass rounded-2xl p-5 text-right"><p className="text-xs uppercase tracking-widest text-gold">Next →</p><p className="text-lg">{next.name}: {next.title}</p></Link> : <Link to="/play" className="glass rounded-2xl p-5 text-right"><p className="text-xs uppercase tracking-widest text-gold">The end →</p><p className="text-lg">Test what you remember</p></Link>}
      </Section>

      <nav aria-label="Timeline scrubber" className="glass fixed bottom-5 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-1.5 rounded-full px-3 py-2 md:flex">
        {PARVAS.map((p) => <Link key={p.id} to={`/story/${p.id}`} title={`${p.name}: ${p.title}`} aria-label={p.name} className={`h-2.5 rounded-full transition-all ${p.id === id ? "w-6 bg-gold" : s.done.includes(p.id) ? "w-2.5 bg-gold/60" : "w-2.5 bg-fg/30 hover:bg-gold"}`} />)}
      </nav>
      <p className="sr-only">{t("story")}</p>
    </>
  );
}

function MiniMap({ placeId }: { placeId: string }) {
  const place = PLACES.find((p) => p.id === placeId);
  if (!place) return null;
  return (
    <Link to="/map" aria-label={`Show ${place.name} on the map`} className="glass fixed bottom-5 left-4 z-40 hidden w-40 overflow-hidden rounded-xl p-1 lg:block">
      <svg viewBox="0 0 1000 700" className="w-full" aria-hidden>
        {REGIONS.map((r) => <circle key={r.id} cx={r.x} cy={r.y} r={r.r * 0.8} fill="var(--gold)" opacity={0.18} />)}
        <circle cx={place.mx} cy={place.my} r={20} fill="var(--crimson)" />
        <circle cx={place.mx} cy={place.my} r={20} fill="none" stroke="var(--crimson)" strokeWidth={3}><animate attributeName="r" from="20" to="70" dur="1.8s" repeatCount="indefinite" /><animate attributeName="opacity" from="1" to="0" dur="1.8s" repeatCount="indefinite" /></circle>
      </svg>
      <p className="px-1 pb-1 text-center text-[10px] uppercase tracking-widest text-muted">📍 {place.name}</p>
    </Link>
  );
}
