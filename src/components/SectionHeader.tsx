"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/Reveal";
import { CalligraphyFlourish } from "@/components/Motifs";

export default function SectionHeader({ label }: { label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <Reveal>
      <div ref={ref} className={`flex items-center gap-4 ${drawn ? "flourish-active" : ""}`}>
        <h2 className="font-display text-xl font-semibold tracking-tight">{label}</h2>
        <CalligraphyFlourish className="shrink-0" />
        <div className="h-px flex-1 bg-[var(--border)]" />
      </div>
    </Reveal>
  );
}
