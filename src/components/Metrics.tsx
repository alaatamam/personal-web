"use client";

import { useCountUp } from "@/lib/useCountUp";
import { Qamar } from "@/components/Motifs";

export type Metric = {
  label: string;
  target: number;
  prefix?: string;
  suffix?: string;
  context: string;
  fill: number;
  dots?: boolean;
};

export default function Metrics({ items }: { items: Metric[] }) {
  return (
    <section
      className="metric-glow relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg)] px-5 py-7 shadow-[0_30px_70px_-35px_rgba(14,28,47,0.45)] sm:px-8 sm:py-8"
      aria-label="Career metrics"
    >
      <Qamar className="qamar-watermark -right-4 -top-6 h-28 w-28 text-[var(--motif)]" />

      <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--muted-dim)]">
        Scale, at a glance
      </p>

      <div className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-4">
        {items.map((m) => (
          <MetricCard key={m.label} metric={m} />
        ))}
      </div>
    </section>
  );
}

function MetricCard({ metric }: { metric: Metric }) {
  const { ref, progress, value } = useCountUp(metric.target);
  const display = `${metric.prefix ?? ""}${value.toLocaleString()}${metric.suffix ?? ""}`;

  return (
    <div ref={ref} className="flex items-end gap-3">
      {metric.dots ? (
        <DotCluster total={metric.target} progress={progress} />
      ) : (
        <div className="metric-vessel" aria-hidden="true">
          <div
            className="metric-vessel-fill"
            style={{ height: `${progress * metric.fill}%` }}
          />
        </div>
      )}
      <div>
        <p className="font-display text-2xl font-semibold text-[var(--text)] sm:text-3xl">
          {display}
        </p>
        <p className="mt-1 text-xs leading-snug text-[var(--muted)]">{metric.label}</p>
        <p className="mt-1 font-mono text-[10px] text-[var(--muted-dim)]">{metric.context}</p>
      </div>
    </div>
  );
}

function DotCluster({ total, progress }: { total: number; progress: number }) {
  const lit = Math.round(total * progress);
  const cols = 14;
  const rows = Math.ceil(total / cols);
  const dots = Array.from({ length: total }, (_, i) => i);

  return (
    <svg
      viewBox={`0 0 ${cols * 6} ${rows * 6}`}
      className="h-10 w-14 shrink-0"
      aria-hidden="true"
    >
      {dots.map((i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const jx = Math.sin(i * 12.9898) * 0.8;
        const jy = Math.cos(i * 78.233) * 0.8;
        const active = i < lit;
        return (
          <circle
            key={i}
            cx={col * 6 + 3 + jx}
            cy={row * 6 + 3 + jy}
            r={active ? 1.6 : 1.1}
            fill={active ? "var(--civic)" : "var(--border)"}
            opacity={active ? 1 : 0.7}
            style={{ transition: "r 0.3s ease, fill 0.3s ease" }}
          />
        );
      })}
    </svg>
  );
}
