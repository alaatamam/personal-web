"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/Reveal";
import { CalligraphyFlourish } from "@/components/Motifs";

export default function SectionHeader({
  index,
  kicker,
  title,
  intro,
}: {
  index: string;
  kicker: string;
  title: string;
  intro?: string;
}) {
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
      <div ref={ref} className={drawn ? "flourish-active" : ""}>
        <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--civic)]">
          <span>{index}</span>
          <span className="h-px w-8 bg-current opacity-50" />
          <span>{kicker}</span>
        </p>
        <div className="mt-3 flex items-end gap-4">
          <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h2>
          <CalligraphyFlourish className="mb-2 hidden shrink-0 sm:block" />
        </div>
        {intro && <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--muted)]">{intro}</p>}
      </div>
    </Reveal>
  );
}
