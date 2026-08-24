"use client";

import { useEffect, useRef, useState } from "react";

type SpineSection = { id: string };

export default function ScrollSpine({
  sections,
  children,
}: {
  sections: SpineSection[];
  children: React.ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [containerHeight, setContainerHeight] = useState(0);
  const [marks, setMarks] = useState<{ id: string; top: number }[]>([]);
  const [reducedMotion] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    if (reducedMotion) return;
    const container = containerRef.current;
    if (!container) return;

    function measure() {
      const containerEl = containerRef.current;
      if (!containerEl) return;
      const rect = containerEl.getBoundingClientRect();
      setContainerHeight(rect.height);
      const containerTop = rect.top + window.scrollY;
      const next = sections.map((s) => {
        const el = document.getElementById(s.id);
        if (!el) return { id: s.id, top: 0 };
        const elTop = el.getBoundingClientRect().top + window.scrollY;
        return { id: s.id, top: elTop - containerTop };
      });
      setMarks(next);
    }

    measure();
    window.addEventListener("resize", measure);

    let raf = 0;
    function onScroll() {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const containerEl = containerRef.current;
        if (!containerEl) return;
        const rect = containerEl.getBoundingClientRect();
        const total = rect.height;
        const traveled = window.innerHeight * 0.35 - rect.top;
        const pct = total > 0 ? Math.min(1, Math.max(0, traveled / total)) : 0;
        setProgress(pct);
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [sections, reducedMotion]);

  return (
    <div ref={containerRef} className="relative">
      {!reducedMotion && containerHeight > 0 && (
        <div
          className="pointer-events-none absolute -left-12 top-2 bottom-2 hidden w-px lg:block"
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-[var(--border)]" />
          <div
            className="absolute inset-x-0 top-0 bg-[var(--motif)]"
            style={{ height: `${progress * 100}%`, transition: "height 0.15s linear" }}
          />
          {marks.map((m) => {
            const markPct = m.top / containerHeight;
            const active = progress >= markPct - 0.02;
            return (
              <div
                key={m.id}
                className="absolute -left-[7px] -top-[7px]"
                style={{ top: `${markPct * 100}%` }}
              >
                <SpineBud active={active} />
              </div>
            );
          })}
        </div>
      )}
      {children}
    </div>
  );
}

function SpineBud({ active }: { active: boolean }) {
  return (
    <svg viewBox="-10 -10 20 20" className="h-3.5 w-3.5 overflow-visible" aria-hidden="true">
      <circle
        r="2.2"
        fill={active ? "var(--motif)" : "var(--bg)"}
        stroke={active ? "var(--motif)" : "var(--border)"}
        strokeWidth="1"
        style={{
          transformOrigin: "0px 0px",
          opacity: active ? 0 : 1,
          transform: active ? "scale(0.4)" : "scale(1)",
          transition: "opacity 0.4s ease, transform 0.4s ease",
        }}
      />
      {[0, 72, 144, 216, 288].map((a, i) => (
        <g key={a} transform={`rotate(${a})`}>
          <ellipse
            cx={0}
            cy={-4.2}
            rx="1.6"
            ry="2.6"
            fill="var(--motif)"
            style={{
              transformOrigin: "0px -4.2px",
              opacity: active ? 1 : 0,
              transform: active ? "scale(1)" : "scale(0.15)",
              transition: `opacity 0.4s ease ${i * 60}ms, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${i * 60}ms`,
            }}
          />
        </g>
      ))}
    </svg>
  );
}
