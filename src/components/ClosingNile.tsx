"use client";

import { useEffect, useRef, useState } from "react";
import { SUDAN_OUTLINE, WHITE_NILE, BLUE_NILE, MAIN_NILE, KHARTOUM, SUDAN_BOUNDS } from "@/lib/sudanGeo";

/* a small echo of the intro: the two Niles draw in and meet at Khartoum
   when the footer scrolls into view */
export default function ClosingNile() {
  const ref = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(() => setDrawn(true), 0);
      return () => clearTimeout(t);
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          obs.disconnect();
        }
      },
      { threshold: 0.6 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const pad = 20;
  const draw = (delay: number, duration = 1.4) => ({
    strokeDasharray: "1 1",
    strokeDashoffset: drawn ? 0 : 1,
    transition: `stroke-dashoffset ${duration}s cubic-bezier(0.65, 0, 0.35, 1) ${delay}s`,
  });

  return (
    <div ref={ref} className="mx-auto w-full opacity-90">
      <svg
        viewBox={`${SUDAN_BOUNDS.x - pad} ${SUDAN_BOUNDS.y - pad} ${SUDAN_BOUNDS.w + pad * 2} ${SUDAN_BOUNDS.h + pad * 2}`}
        className="h-auto w-full"
        aria-hidden="true"
      >
        <path d={SUDAN_OUTLINE} fill="var(--panel)" stroke="var(--border)" strokeWidth="8" strokeLinejoin="round" />
        <path d={WHITE_NILE} fill="none" stroke="var(--intro-white-nile)" strokeWidth="12" strokeLinecap="round" pathLength={1} style={draw(0)} />
        <path d={BLUE_NILE} fill="none" stroke="var(--civic)" strokeWidth="12" strokeLinecap="round" pathLength={1} style={draw(0)} />
        <path d={MAIN_NILE} fill="none" stroke="var(--motif)" strokeWidth="12" strokeLinecap="round" pathLength={1} style={draw(1.3, 1.6)} />
        <circle
          cx={KHARTOUM.x}
          cy={KHARTOUM.y}
          r="16"
          fill="var(--text)"
          style={{ opacity: drawn ? 1 : 0, transition: "opacity 0.4s ease 1.3s" }}
        />
      </svg>
    </div>
  );
}
