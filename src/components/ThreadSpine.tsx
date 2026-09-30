"use client";

import { useEffect, useRef, useState } from "react";

type Mark = { id: string; y: number };

/* The intro's blue thread, carried down the whole page in the left margin.
   It draws as you scroll, sways between sections, and each section's knot
   ripples when the thread reaches it. Wide screens only, where there is a
   margin for it to live in. */
export default function ThreadSpine({ sections, children }: { sections: string[]; children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [height, setHeight] = useState(0);
  const [marks, setMarks] = useState<Mark[]>([]);
  const [progress, setProgress] = useState(0);
  const [tip, setTip] = useState({ x: 24, y: 0 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;

    function measure() {
      const c = containerRef.current;
      if (!c) return;
      const top = c.getBoundingClientRect().top + window.scrollY;
      setHeight(c.offsetHeight);
      setMarks(
        sections.flatMap((id) => {
          const el = document.getElementById(id);
          return el ? [{ id, y: el.getBoundingClientRect().top + window.scrollY - top + 8 }] : [];
        })
      );
    }

    function onScroll() {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const c = containerRef.current;
        if (!c) return;
        const rect = c.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (window.innerHeight * 0.5 - rect.top) / rect.height));
        setProgress(p);
        const path = pathRef.current;
        if (path) {
          const pt = path.getPointAtLength(p * path.getTotalLength());
          setTip({ x: pt.x, y: pt.y });
        }
      });
    }

    const ro = new ResizeObserver(() => {
      measure();
      onScroll();
    });
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [sections]);

  // sway left and right between knots, like a river finding its way down
  const pts = [{ x: 24, y: 0 }, ...marks.map((m, i) => ({ x: i % 2 ? 34 : 14, y: m.y })), { x: 24, y: height }];
  let d = `M${pts[0].x},${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const my = (a.y + b.y) / 2;
    d += ` C${a.x},${my} ${b.x},${my} ${b.x},${b.y}`;
  }

  return (
    <div ref={containerRef} className="relative">
      {height > 0 && (
        <svg
          className="pointer-events-none absolute top-0 z-10 hidden xl:block"
          style={{ left: "calc(50% - 576px - 76px)", width: 48, height }}
          viewBox={`0 0 48 ${height}`}
          aria-hidden="true"
        >
          <path d={d} fill="none" stroke="var(--motif)" strokeOpacity={0.15} strokeWidth={1.5} />
          <path
            ref={pathRef}
            d={d}
            fill="none"
            stroke="var(--motif)"
            strokeWidth={2.2}
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1 1"
            strokeDashoffset={1 - progress}
          />
          {marks.map((m, i) => {
            const reached = tip.y >= m.y - 2;
            const x = i % 2 ? 34 : 14;
            return (
              <g key={m.id}>
                <circle
                  cx={x}
                  cy={m.y}
                  r={reached ? 16 : 5}
                  fill="none"
                  stroke="var(--motif)"
                  style={{ opacity: reached ? 0 : 0.5, transition: "r 0.9s ease-out, opacity 0.9s ease-out" }}
                />
                <circle
                  cx={x}
                  cy={m.y}
                  r={5}
                  fill={reached ? "var(--motif)" : "var(--bg)"}
                  stroke="var(--motif)"
                  strokeWidth={1.5}
                  style={{ transition: "fill 0.4s ease" }}
                />
              </g>
            );
          })}
          {progress > 0 && progress < 1 && (
            <>
              <circle cx={tip.x} cy={tip.y} r={9} fill="var(--motif)" opacity={0.18} />
              <circle cx={tip.x} cy={tip.y} r={3.5} fill="var(--motif)" />
            </>
          )}
        </svg>
      )}
      {children}
    </div>
  );
}
