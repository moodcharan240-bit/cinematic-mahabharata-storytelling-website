import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";
import { motion } from "framer-motion";
import { CHARACTER_ART, IMAGES, type ImgKey } from "@/data/images";
import { CHARACTERS, CHAR_MAP, type Character, type Status, type Sym } from "@/data/characters";
import { useStore } from "@/lib/store";
import { chime } from "@/lib/audio";

/* ───── Symbols (gold line-art that can draw itself) ───── */
const SYM_PATHS: Record<Sym, string[]> = {
  bow: ["M28 8 Q86 50 28 92", "M28 8 L28 92", "M28 50 L94 50", "M84 42 L94 50 L84 58"],
  chakra: ["M50 50 m-14 0 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0", "M50 50 m-38 0 a38 38 0 1 0 76 0 a38 38 0 1 0 -76 0", "M50 12 L50 88", "M12 50 L88 50", "M23 23 L77 77", "M77 23 L23 77", "M50 4 L56 14 L44 14 Z"],
  gada: ["M50 94 L50 44", "M50 30 m-18 0 a18 22 0 1 0 36 0 a18 22 0 1 0 -36 0", "M32 30 L68 30", "M50 8 L50 14", "M40 62 L60 62"],
  lotus: ["M50 88 C20 70 20 40 50 20 C80 40 80 70 50 88", "M50 88 C22 84 8 62 14 44 C34 48 46 66 50 88", "M50 88 C78 84 92 62 86 44 C66 48 54 66 50 88", "M20 92 L80 92"],
  flame: ["M50 94 C20 84 18 56 38 38 C38 52 46 56 50 56 C46 40 56 24 52 6 C80 28 86 56 78 76 C74 88 62 94 50 94", "M50 94 C38 88 38 74 50 62 C62 74 62 88 50 94"],
  banner: ["M26 94 L26 6", "M26 12 L84 28 L26 46 Z", "M26 12 L26 46", "M18 94 L34 94"],
  sun: ["M50 50 m-20 0 a20 20 0 1 0 40 0 a20 20 0 1 0 -40 0", "M50 6 L50 20", "M50 80 L50 94", "M6 50 L20 50", "M80 50 L94 50", "M19 19 L29 29", "M71 71 L81 81", "M81 19 L71 29", "M29 71 L19 81"],
  arrow: ["M14 86 L86 14", "M60 14 L86 14 L86 40", "M14 86 L26 70", "M14 86 L30 80"],
  conch: ["M50 50 m-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0", "M50 50 C58 40 70 48 66 60 C60 76 36 74 30 56 C24 36 46 20 66 28 C86 38 88 66 70 82", "M70 82 L84 92"],
  dice: ["M16 16 H84 V84 H16 Z", "M30 30 m-3 0 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0", "M70 70 m-3 0 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0", "M50 50 m-3 0 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0", "M70 30 m-3 0 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0", "M30 70 m-3 0 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0"],
  staff: ["M50 96 L50 24", "M50 14 m-10 0 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0", "M36 40 L64 40", "M40 54 L60 54"],
  river: ["M8 30 C26 18 36 42 52 30 S78 18 92 30", "M8 52 C26 40 36 64 52 52 S78 40 92 52", "M8 74 C26 62 36 86 52 74 S78 62 92 74"],
  serpent: ["M20 90 C20 60 70 70 70 44 C70 22 40 24 40 40 C40 52 56 52 56 40", "M56 40 L64 34 L56 30"],
  feather: ["M50 96 C50 70 50 50 50 30", "M50 30 m-18 0 a18 28 0 1 0 36 0 a18 28 0 1 0 -36 0", "M50 34 m-8 0 a8 12 0 1 0 16 0 a8 12 0 1 0 -16 0", "M50 34 m-3 0 a3 5 0 1 0 6 0 a3 5 0 1 0 -6 0"],
};

export function SymIcon({ sym, size = 64, color = "currentColor", draw = false, className = "" }: { sym: Sym; size?: number; color?: string; draw?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      {SYM_PATHS[sym].map((d, i) => (
        <path key={i} d={d} className={draw ? "draw" : ""} style={draw ? ({ "--len": 400, animationDelay: `${i * 0.25}s` } as CSSProperties) : undefined} />
      ))}
    </svg>
  );
}

function MandalaShapes() {
  return (
    <>
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 30})`}>
          <ellipse cx="0" cy="-58" rx="12" ry="34" />
          <ellipse cx="0" cy="-80" rx="5" ry="14" />
        </g>
      ))}
      {[18, 36, 94].map((r) => <circle key={r} r={r} />)}
      <polygon points="0,-30 26,15 -26,15" />
      <polygon points="0,30 26,-15 -26,-15" />
    </>
  );
}

export function Mandala({ size = 220, color = "var(--gold)", spin = true, className = "" }: { size?: number; color?: string; spin?: boolean; className?: string }) {
  return (
    <svg viewBox="-100 -100 200 200" width={size} height={size} fill="none" stroke={color} strokeWidth={0.7} className={className} aria-hidden style={spin ? { animation: "mspin 90s linear infinite" } : undefined}>
      <MandalaShapes />
    </svg>
  );
}

/* ───── Images ───── */
export function Img({ k, className = "", pos = "50% 50%", ken = false, eager = false }: { k: ImgKey; className?: string; pos?: string; ken?: boolean; eager?: boolean }) {
  const meta = IMAGES[k];
  const [err, setErr] = useState(false);
  if (err) return <div role="img" aria-label={meta.alt} className={`bg-gradient-to-br from-bg2 to-bg ${className}`} />;
  return (
    <img src={meta.src} alt={meta.alt} title={`${meta.credit}`} loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setErr(true)}
      className={`${ken ? "kenburns" : ""} ${className}`} style={{ objectFit: "cover", objectPosition: pos }} />
  );
}

/* ───── Generative emblem portrait (no faces: respectful, consistent) ───── */
export function Portrait({ c, className = "", animate = false }: { c: Character; className?: string; animate?: boolean }) {
  const id = `g-${c.id}`;
  if (c.art) {
    const art = CHARACTER_ART[c.art];
    return <img src={art.src} alt={art.alt} title={art.credit} loading="lazy" decoding="async" className={`object-cover ${className}`} />;
  }
  return (
    <svg viewBox="0 0 400 500" className={className} role="img" aria-label={`Emblem portrait of ${c.name}: ${c.sym} symbol in ${c.accent} on a mandala`}>
      <defs>
        <radialGradient id={id} cx="50%" cy="38%" r="75%">
          <stop offset="0" stopColor={c.accent} stopOpacity="0.55" />
          <stop offset="0.55" stopColor={c.accent} stopOpacity="0.14" />
          <stop offset="1" stopColor="#05060f" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill="#090a1c" />
      <rect width="400" height="500" fill={`url(#${id})`} />
      <svg x={30} y={45} width={340} height={340} viewBox="-100 -100 200 200" fill="none" stroke={c.accent} strokeWidth={0.7} opacity={0.5}><MandalaShapes /></svg>
      <svg x={110} y={125} width={180} height={180} viewBox="0 0 100 100" fill="none" stroke={c.accent} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
        {SYM_PATHS[c.sym].map((d, i) => <path key={i} d={d} className={animate ? "draw" : ""} style={animate ? ({ "--len": 400, animationDelay: `${i * 0.25}s` } as CSSProperties) : undefined} />)}
      </svg>
      <text x="200" y="410" textAnchor="middle" fill="#f3ead7" fontSize="46" className="dev">{c.dev}</text>
      <text x="200" y="448" textAnchor="middle" fill={c.accent} fontSize="17" letterSpacing="6" fontFamily="Cinzel, serif">{c.name.toUpperCase()}</text>
      <rect x="12" y="12" width="376" height="476" fill="none" stroke={c.accent} strokeOpacity="0.55" />
      <rect x="20" y="20" width="360" height="460" fill="none" stroke={c.accent} strokeOpacity="0.25" />
    </svg>
  );
}

/* ───── Badges ───── */
const BADGE: Record<Status, string> = { Text: "#4ade80", Tradition: "#f0883e", "Later retelling": "#c084fc", "Scholarly view": "#38bdf8" };
export function Badge({ status }: { status: Status }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] uppercase tracking-wider" style={{ borderColor: BADGE[status], color: BADGE[status] }}>
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: BADGE[status] }} />{status}
    </span>
  );
}

/* ───── Motion helpers ───── */
export function Reveal({ children, delay = 0, y = 28, className = "" }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.8, delay, ease: [0.2, 0.7, 0.2, 1] }} className={className}>
      {children}
    </motion.div>
  );
}

export function Magnetic({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className={`inline-block transition-transform duration-200 ease-out ${className}`}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        ref.current!.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
      }}
      onMouseLeave={() => { if (ref.current) ref.current.style.transform = ""; }}>
      {children}
    </div>
  );
}

export function Tilt({ children, className = "", glow = "var(--gold)" }: { children: ReactNode; className?: string; glow?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className={`relative transition-transform duration-200 ease-out will-change-transform ${className}`} style={{ transformStyle: "preserve-3d" }}
      onMouseMove={(e) => {
        const el = ref.current!, r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateY(${px * 8}deg) rotateX(${-py * 8}deg)`;
        el.style.boxShadow = `0 20px 50px -20px ${glow}`;
      }}
      onMouseLeave={() => { if (ref.current) { ref.current.style.transform = ""; ref.current.style.boxShadow = ""; } }}>
      {children}
    </div>
  );
}

export function Ripple({ children, className = "", onClick, ...rest }: { children: ReactNode; className?: string; onClick?: () => void } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button {...rest} className={`relative overflow-hidden ${className}`}
      onClick={(e) => {
        chime();
        const b = e.currentTarget, r = b.getBoundingClientRect();
        const s = document.createElement("span");
        s.style.cssText = `position:absolute;left:${e.clientX - r.left}px;top:${e.clientY - r.top}px;width:10px;height:10px;margin:-5px;border-radius:50%;background:rgba(255,220,140,.5);animation:ripple .7s ease-out forwards;pointer-events:none`;
        b.appendChild(s);
        setTimeout(() => s.remove(), 700);
        onClick?.();
      }}>
      {children}
    </button>
  );
}

/* ───── Ember particles (2D canvas, adaptive) ───── */
export function Particles({ count = 60, color = "255,176,80", className = "" }: { count?: number; color?: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useStore((s) => s.reduceMotion);
  useEffect(() => {
    const cv = ref.current;
    if (!cv || reduce || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const low = (navigator.hardwareConcurrency ?? 8) <= 4;
    const n = low ? Math.floor(count / 3) : count;
    const ctx = cv.getContext("2d")!;
    let w = 0, h = 0, raf = 0;
    const resize = () => { w = cv.width = cv.offsetWidth; h = cv.height = cv.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);
    const ps = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, r: 0.6 + Math.random() * 2, v: 0.2 + Math.random() * 0.7, ph: Math.random() * 6 }));
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        p.y -= p.v; p.ph += 0.02; p.x += Math.sin(p.ph) * 0.4;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        const a = 0.25 + 0.5 * Math.abs(Math.sin(p.ph));
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5);
        g.addColorStop(0, `rgba(${color},${a})`); g.addColorStop(1, `rgba(${color},0)`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 5, 0, 6.3); ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [count, color, reduce]);
  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}

/* ───── Radar chart ───── */
export function Radar({ data, color = "#e0b455", data2, color2 = "#38bdf8", size = 280 }: { data: Record<string, number>; color?: string; data2?: Record<string, number>; color2?: string; size?: number }) {
  const keys = Object.keys(data);
  const c = size / 2, R = size / 2 - 42;
  const pt = (i: number, v: number) => { const a = (Math.PI * 2 * i) / keys.length - Math.PI / 2; return [c + Math.cos(a) * R * (v / 10), c + Math.sin(a) * R * (v / 10)]; };
  const poly = (d: Record<string, number>) => keys.map((k, i) => pt(i, d[k] ?? 0).join(",")).join(" ");
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width="100%" style={{ maxWidth: size }} role="img" aria-label={"Skills radar: " + keys.map((k) => `${k} ${data[k]}`).join(", ")}>
      {[2, 4, 6, 8, 10].map((v) => <polygon key={v} points={keys.map((_, i) => pt(i, v).join(",")).join(" ")} fill="none" stroke="var(--line)" />)}
      {keys.map((k, i) => { const [x, y] = pt(i, 11.8); const [x0, y0] = pt(i, 10); return <g key={k}><line x1={c} y1={c} x2={x0} y2={y0} stroke="var(--line)" /><text x={x} y={y} fontSize="10.5" textAnchor="middle" dominantBaseline="middle" fill="var(--muted)">{k}</text></g>; })}
      <motion.polygon initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} style={{ transformOrigin: "center" }} points={poly(data)} fill={color} fillOpacity={0.28} stroke={color} strokeWidth={2} />
      {data2 && <motion.polygon initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} style={{ transformOrigin: "center" }} points={poly(data2)} fill={color2} fillOpacity={0.22} stroke={color2} strokeWidth={2} />}
    </svg>
  );
}

/* ───── Names (Sanskrit layer) ───── */
const NAME_LIST = CHARACTERS.map((c) => ({ id: c.id, name: c.name })).sort((a, b) => b.name.length - a.name.length);
const NAME_RE = new RegExp(`\\b(${NAME_LIST.map((n) => n.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`, "g");
const NAME_ID = Object.fromEntries(NAME_LIST.map((n) => [n.name, n.id]));

export function speak(text: string, lang = "en-IN", rate = 1, h?: { onBoundary?: (i: number) => void; onEnd?: () => void }) {
  if (!("speechSynthesis" in window)) { h?.onEnd?.(); return () => {}; }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang; u.rate = rate;
  const v = window.speechSynthesis.getVoices().find((x) => x.lang.toLowerCase().startsWith(lang.toLowerCase().slice(0, 2)));
  if (v) u.voice = v;
  u.onboundary = (e) => h?.onBoundary?.(e.charIndex);
  u.onend = () => h?.onEnd?.();
  u.onerror = () => h?.onEnd?.();
  window.speechSynthesis.speak(u);
  return () => window.speechSynthesis.cancel();
}

export function NameLink({ id, children }: { id: string; children: ReactNode }) {
  const set = useStore((s) => s.set);
  const c = CHAR_MAP[id];
  if (!c) return <>{children}</>;
  return (
    <button className="name-link" onClick={() => set({ peek: id })} aria-label={`Open ${c.name}`}>
      {children}
      <span className="tip" role="tooltip"><span className="dev block text-base">{c.dev}</span>{c.iast}{c.meaning ? <span className="block opacity-70">{c.meaning.slice(0, 48)}</span> : null}</span>
    </button>
  );
}

export function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let last = 0, m: RegExpExecArray | null, i = 0;
  NAME_RE.lastIndex = 0;
  while ((m = NAME_RE.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(<NameLink key={i++} id={NAME_ID[m[0]]}>{m[0]}</NameLink>);
    last = m.index + m[0].length;
  }
  parts.push(text.slice(last));
  return <>{parts}</>;
}

/* ───── Page chrome ───── */
export function PageHero({ title, kicker, sub, img, pos }: { title: string; kicker: string; sub: string; img: ImgKey; pos?: string }) {
  return (
    <header className="relative flex min-h-[56vh] items-end overflow-hidden pt-28">
      <Img k={img} ken eager pos={pos} className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/60 to-bg/20" />
      <Particles count={30} />
      <div className="relative mx-auto w-full max-w-6xl px-5 pb-14">
        <p className="mb-3 text-xs uppercase tracking-[0.4em] text-gold">{kicker}</p>
        <h1 className="ink gold-text text-4xl font-bold sm:text-6xl">{title}</h1>
        <p className="serif mt-4 max-w-2xl text-xl text-fg/85 sm:text-2xl">{sub}</p>
      </div>
    </header>
  );
}

export function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`mx-auto max-w-6xl px-5 py-12 ${className}`}>{children}</section>;
}

export function Interpretive({ children }: { children: ReactNode }) {
  return <p className="glass mt-4 rounded-lg px-4 py-3 text-sm text-muted"><span className="mr-2 text-gold">◆ Interpretive</span>{children}</p>;
}
