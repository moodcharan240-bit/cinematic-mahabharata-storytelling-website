import { useRef, useState, type ReactNode } from "react";

/** SVG viewport with wheel zoom, drag pan, two-finger pinch and +/- buttons. */
export default function PanZoom({ w, h, children, className = "", label }: { w: number; h: number; children: ReactNode; className?: string; label: string }) {
  const [v, setV] = useState({ x: 0, y: 0, z: 1 });
  const ref = useRef<SVGSVGElement>(null);
  const pts = useRef(new Map<number, { x: number; y: number }>());
  const last = useRef<{ x: number; y: number; d: number } | null>(null);

  const zoomAt = (f: number, cx = 0.5, cy = 0.5) => setV((o) => {
    const z = Math.min(5, Math.max(0.7, o.z * f));
    const vw = w / o.z, vh = h / o.z, nw = w / z, nh = h / z;
    return { z, x: o.x + (vw - nw) * cx, y: o.y + (vh - nh) * cy };
  });

  return (
    <div className={`relative touch-none overflow-hidden rounded-2xl ornament ${className}`}>
      <svg ref={ref} viewBox={`${v.x} ${v.y} ${w / v.z} ${h / v.z}`} className="h-full w-full select-none" role="group" aria-label={label}
        onWheel={(e) => { const r = ref.current!.getBoundingClientRect(); zoomAt(e.deltaY < 0 ? 1.12 : 0.89, (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); }}
        onPointerDown={(e) => { pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY }); last.current = null; }}
        onPointerUp={(e) => { pts.current.delete(e.pointerId); last.current = null; }}
        onPointerLeave={(e) => { pts.current.delete(e.pointerId); last.current = null; }}
        onPointerMove={(e) => {
          if (!pts.current.has(e.pointerId)) return;
          const prev = pts.current.get(e.pointerId)!;
          pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
          const r = ref.current!.getBoundingClientRect();
          if (pts.current.size === 2) {
            const [a, b] = [...pts.current.values()];
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            if (last.current) zoomAt(d / last.current.d, 0.5, 0.5);
            last.current = { x: 0, y: 0, d };
          } else if (e.buttons || e.pointerType === "touch") {
            setV((o) => ({ ...o, x: o.x - ((e.clientX - prev.x) * (w / o.z)) / r.width, y: o.y - ((e.clientY - prev.y) * (h / o.z)) / r.height }));
          }
        }}>
        {children}
      </svg>
      <div className="absolute right-3 top-3 flex flex-col gap-1">
        {[["+", 1.3, "Zoom in"], ["−", 0.77, "Zoom out"]].map(([t, f, l]) => <button key={l as string} onClick={() => zoomAt(f as number)} aria-label={l as string} className="glass h-9 w-9 rounded-lg text-lg">{t}</button>)}
        <button onClick={() => setV({ x: 0, y: 0, z: 1 })} aria-label="Reset view" className="glass h-9 w-9 rounded-lg text-xs">⟲</button>
      </div>
    </div>
  );
}
