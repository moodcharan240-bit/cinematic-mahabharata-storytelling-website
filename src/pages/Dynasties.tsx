import { useMemo, useState, useEffect } from "react";
import { forceSimulation, forceLink, forceManyBody, forceCenter, forceCollide, type SimulationNodeDatum } from "d3-force";
import PanZoom from "@/components/PanZoom";
import { PageHero, Section } from "@/components/ui";
import { DNODES, DEDGES, type DNode, type EdgeKind } from "@/data/world";
import { CHAR_MAP } from "@/data/characters";
import { useStore } from "@/lib/store";

const NODES: DNode[] = [...DNODES, { id: "drona", label: "Drona", gen: 3, line: "Other" }];
const NID = new Set(NODES.map((n) => n.id));
const EDGES = DEDGES.filter(([a, b]) => NID.has(a) && NID.has(b));
const LINE_COL: Record<DNode["line"], string> = { Kuru: "#e0b455", Yadava: "#38bdf8", Panchala: "#f87171", Gandhara: "#a78bfa", Other: "#9ca3af" };
const EDGE_COL: Record<EdgeKind, string> = { parent: "#e0b455", spouse: "#f472b6", sibling: "#60a5fa", guru: "#4ade80", friend: "#38bdf8", foe: "#f87171" };

function path(from: string, to: string) {
  const adj = new Map<string, { id: string; kind: EdgeKind; dir: 1 | -1 }[]>();
  EDGES.forEach(([a, b, k]) => { (adj.get(a) ?? adj.set(a, []).get(a)!).push({ id: b, kind: k, dir: 1 }); (adj.get(b) ?? adj.set(b, []).get(b)!).push({ id: a, kind: k, dir: -1 }); });
  const prev = new Map<string, { id: string; kind: EdgeKind; dir: 1 | -1 } | null>([[from, null]]);
  const q = [from];
  while (q.length) {
    const cur = q.shift()!;
    if (cur === to) break;
    for (const n of adj.get(cur) ?? []) if (!prev.has(n.id)) { prev.set(n.id, { id: cur, kind: n.kind, dir: n.dir }); q.push(n.id); }
  }
  if (!prev.has(to)) return null;
  const steps: { from: string; to: string; kind: EdgeKind; dir: 1 | -1 }[] = [];
  let c = to;
  while (prev.get(c)) { const p = prev.get(c)!; steps.unshift({ from: p.id, to: c, kind: p.kind, dir: p.dir }); c = p.id; }
  return steps;
}
const word = (k: EdgeKind, dir: 1 | -1) => (k === "parent" ? (dir === 1 ? "is the parent of" : "is the child of") : k === "spouse" ? "is married to" : k === "sibling" ? "is a sibling of" : k === "guru" ? (dir === 1 ? "taught" : "was taught by") : k === "friend" ? "is a friend of" : "opposes");
const label = (id: string) => NODES.find((n) => n.id === id)?.label ?? id;

export default function Dynasties() {
  const [view, setView] = useState<"tree" | "web">("tree");
  const [line, setLine] = useState<DNode["line"] | "All">("All");
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());
  const [a, setA] = useState("karna"), [b, setB] = useState("draupadi");
  const [hov, setHov] = useState<string | null>(null);
  const unlock = useStore((s) => s.unlock);
  const set = useStore((s) => s.set);
  const route = useMemo(() => path(a, b), [a, b]);
  useEffect(() => { if (route && route.length) unlock("pathfinder"); }, [route, unlock]);
  const on = new Set(route?.flatMap((s) => [s.from, s.to]));
  const onEdge = new Set(route?.map((s) => [s.from, s.to].sort().join("|")));

  // hidden descendants
  const hidden = useMemo(() => {
    const h = new Set<string>();
    const kids = (id: string) => EDGES.filter(([x, , k]) => x === id && k === "parent").map(([, y]) => y);
    const walk = (id: string) => kids(id).forEach((k) => { if (!h.has(k)) { h.add(k); walk(k); } });
    collapsed.forEach(walk);
    return h;
  }, [collapsed]);

  const pos = useMemo(() => {
    const m: Record<string, { x: number; y: number }> = {};
    const gens = [...new Set(NODES.map((n) => n.gen))];
    gens.forEach((g) => { const row = NODES.filter((n) => n.gen === g); row.forEach((n, i) => { m[n.id] = { x: 70 + ((i + 0.5) * 1560) / row.length, y: 70 + g * 95 }; }); });
    return m;
  }, []);

  const web = useMemo(() => {
    type N = SimulationNodeDatum & { id: string };
    const ns: N[] = NODES.map((n) => ({ id: n.id }));
    const ls = EDGES.map(([s, t, k]) => ({ source: s, target: t, k }));
    const sim = forceSimulation(ns).force("link", forceLink<N, (typeof ls)[number]>(ls).id((d) => d.id).distance(70).strength(0.5)).force("charge", forceManyBody().strength(-260)).force("center", forceCenter(800, 400)).force("collide", forceCollide(26)).stop();
    for (let i = 0; i < 320; i++) sim.tick();
    return Object.fromEntries(ns.map((n) => [n.id, { x: n.x ?? 0, y: n.y ?? 0 }]));
  }, []);

  const P = view === "tree" ? pos : web;
  const vis = (n: DNode) => !hidden.has(n.id) && (line === "All" || n.line === line || n.id === "kuru");
  const open = (id: string) => { if (CHAR_MAP[id]) set({ peek: id }); };

  return (
    <>
      <PageHero title="Dynasties" kicker="Chandravamsha → Puru → Kuru" sub="A living family tree and a constellation of every bond: blood, marriage, teaching, friendship and enmity." img="court" />
      <Section>
        <div className="mb-4 flex flex-wrap items-center gap-2">
          {(["tree", "web"] as const).map((v) => <button key={v} onClick={() => setView(v)} aria-pressed={view === v} className={`rounded-full border px-4 py-1.5 text-sm ${view === v ? "border-gold bg-gold/20 text-gold" : "border-line text-muted"}`}>{v === "tree" ? "Family tree" : "Relationship constellation"}</button>)}
          <span className="mx-2 h-5 w-px bg-line" />
          {(["All", "Kuru", "Yadava", "Panchala", "Gandhara"] as const).map((l) => <button key={l} onClick={() => setLine(l)} aria-pressed={line === l} className={`rounded-full border px-3 py-1 text-sm ${line === l ? "border-gold text-gold" : "border-line text-muted"}`}>{l === "All" ? "All lines" : l}</button>)}
          {collapsed.size > 0 && <button onClick={() => setCollapsed(new Set())} className="text-sm text-gold">Expand all</button>}
        </div>
        <PanZoom w={1640} h={view === "tree" ? 820 : 800} label={view === "tree" ? "Dynasty tree" : "Relationship constellation"} className="aspect-[16/8.4] bg-gradient-to-b from-bg2 to-bg">
          {EDGES.filter(([x, y, k]) => (view === "web" || k === "parent" || k === "spouse") && !hidden.has(x) && !hidden.has(y)).map(([x, y, k]) => {
            const p1 = P[x], p2 = P[y]; if (!p1 || !p2) return null;
            const hot = onEdge.has([x, y].sort().join("|")) || hov === x || hov === y;
            const dim = (line !== "All" && !(vis(NODES.find((n) => n.id === x)!) && vis(NODES.find((n) => n.id === y)!))) || (route && !hot);
            const my = (p1.y + p2.y) / 2;
            return <path key={x + y + k} d={view === "tree" && k === "parent" ? `M${p1.x},${p1.y + 16} C${p1.x},${my} ${p2.x},${my} ${p2.x},${p2.y - 16}` : `M${p1.x},${p1.y} L${p2.x},${p2.y}`} fill="none" stroke={hot && route ? "#fff" : EDGE_COL[k]} strokeWidth={hot ? 3 : 1.4} strokeDasharray={k === "spouse" ? "4 4" : undefined} opacity={dim ? 0.1 : hot ? 1 : 0.55} />;
          })}
          {NODES.filter((n) => !hidden.has(n.id)).map((n) => {
            const p = P[n.id]; const faded = !vis(n) || (route && !on.has(n.id));
            return (
              <g key={n.id} transform={`translate(${p.x} ${p.y})`} opacity={faded ? 0.18 : 1} className="cursor-pointer" tabIndex={0} role="button" aria-label={`${n.label}. Enter to preview, D to collapse`}
                onClick={() => open(n.id)} onDoubleClick={() => setCollapsed((c) => { const x = new Set(c); x.has(n.id) ? x.delete(n.id) : x.add(n.id); return x; })} onMouseEnter={() => setHov(n.id)} onMouseLeave={() => setHov(null)}
                onKeyDown={(e) => { if (e.key === "Enter") open(n.id); if (e.key.toLowerCase() === "d") setCollapsed((c) => { const x = new Set(c); x.has(n.id) ? x.delete(n.id) : x.add(n.id); return x; }); }}>
                <circle r={on.has(n.id) ? 22 : 16} fill="var(--bg2)" stroke={LINE_COL[n.line]} strokeWidth={on.has(n.id) ? 4 : 2} style={{ filter: on.has(n.id) ? `drop-shadow(0 0 8px ${LINE_COL[n.line]})` : undefined }} />
                {collapsed.has(n.id) && <text y={5} textAnchor="middle" fontSize="16" fill="var(--gold)">+</text>}
                <text y={view === "tree" ? 34 : 30} textAnchor="middle" fontSize="13" fill="var(--fg)" fontFamily="Cinzel, serif">{n.label}</text>
              </g>
            );
          })}
        </PanZoom>
        <p className="mt-2 text-xs text-muted">Click a person to preview · double-click (or press D) to collapse their descendants · scroll or pinch to zoom · drag to pan. Gold = Kuru, blue = Yadava, red = Panchala, violet = Gandhara. {view === "web" && "Line colours: gold parent, pink spouse, blue sibling, green teacher, cyan friend, red foe."}</p>

        <div className="glass mt-10 rounded-2xl p-6">
          <h2 className="text-2xl">How are they related?</h2>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <select value={a} onChange={(e) => setA(e.target.value)} className="glass rounded-lg px-3 py-2" aria-label="First person">{NODES.map((n) => <option className="text-black" key={n.id} value={n.id}>{n.label}</option>)}</select><span className="text-gold">→</span>
            <select value={b} onChange={(e) => setB(e.target.value)} className="glass rounded-lg px-3 py-2" aria-label="Second person">{NODES.map((n) => <option className="text-black" key={n.id} value={n.id}>{n.label}</option>)}</select>
          </div>
          <div className="serif mt-5 text-2xl" aria-live="polite">
            {a === b ? "That is the same person." : route ? <ol className="space-y-1">{route.map((s, i) => <li key={i}><b className="text-gold">{label(s.from)}</b> {word(s.kind, s.dir)} <b className="text-gold">{label(s.to)}</b></li>)}<li className="text-base text-muted">{route.length} step{route.length > 1 ? "s" : ""} apart. The path is highlighted on the {view === "tree" ? "tree" : "constellation"}.</li></ol> : "No connection found in the data."}
          </div>
        </div>
      </Section>
    </>
  );
}
