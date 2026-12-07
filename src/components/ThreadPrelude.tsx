"use client";

import { useMemo } from "react";
import { clamp, prog, easeInOut, easeOut } from "@/lib/motion";

/* ---------- WHO IS ALA'A ----------
   A single blue thread winds down the screen, stopping at each chapter of
   one running sentence. After the last stop it swings off the bottom-right
   of the screen, which is exactly where the Blue Nile enters the Khartoum
   scene that follows, so the thread appears to become the river.
------------------------------------ */

type Chapter = { lead: string; detail: string; current?: boolean };

const CHAPTERS: Chapter[] = [
  {
    lead: "A Sr. Manager of Data Science,",
    detail: "leading data science & analytics at United Way of Massachusetts Bay",
    current: true,
  },
  {
    lead: "an AI / ML engineer,",
    detail: "ML, NLP & LLM systems · United Nations · UC Berkeley CHAI",
  },
  {
    lead: "a biostatistician,",
    detail: "longitudinal EHR modeling · endometriosis diagnostic disparities with NIH All of Us",
  },
  {
    lead: "a bioinformatician,",
    detail: "mining biomedical literature and data for therapeutic targets and mechanisms",
  },
  {
    lead: "and a builder of health technology.",
    detail: "Co-founder & lead engineer · Wasl Health",
  },
];

const TITLE: [number, number] = [200, 1000];
const THREAD_START = 1200;
const TRAVEL = 900;
const DWELL = 1500;
const leaveAt = (k: number) => THREAD_START + k * (TRAVEL + DWELL);
const arriveAt = (k: number) => leaveAt(k) + TRAVEL;

const LAST = CHAPTERS.length - 1;
const EXIT: [number, number] = [arriveAt(LAST) + DWELL, arriveAt(LAST) + DWELL + 1700];
const FINAL_LINE: [number, number] = [EXIT[0] + 250, EXIT[0] + 850];

/** when the Khartoum scene starts underneath, and the prelude fades away */
export const PRELUDE_HANDOFF = EXIT[1] - 400;
export const PRELUDE_FADE: [number, number] = [PRELUDE_HANDOFF, PRELUDE_HANDOFF + 700];
export const PRELUDE_BEATS = [THREAD_START, ...CHAPTERS.map((_, k) => arriveAt(k)), EXIT[0], PRELUDE_HANDOFF];

type Pt = { x: number; y: number };

/* Catmull-Rom through the points, as cubic Bézier segments, sampled
   densely enough that length lookups along the curve are smooth */
function buildThread(points: Pt[]) {
  const segs: [Pt, Pt, Pt, Pt][] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    segs.push([
      p1,
      { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 },
      { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 },
      p2,
    ]);
  }

  const d = `M${points[0].x},${points[0].y}` + segs.map(([, c1, c2, p]) => ` C${c1.x},${c1.y} ${c2.x},${c2.y} ${p.x},${p.y}`).join("");

  const samples: { len: number; x: number; y: number }[] = [{ len: 0, ...points[0] }];
  const pointLens = [0];
  let len = 0;
  for (const [a, b, c, e] of segs) {
    for (let j = 1; j <= 48; j++) {
      const u = j / 48;
      const m = 1 - u;
      const x = m * m * m * a.x + 3 * m * m * u * b.x + 3 * m * u * u * c.x + u * u * u * e.x;
      const y = m * m * m * a.y + 3 * m * m * u * b.y + 3 * m * u * u * c.y + u * u * u * e.y;
      const prev = samples[samples.length - 1];
      len += Math.hypot(x - prev.x, y - prev.y);
      samples.push({ len, x, y });
    }
    pointLens.push(len);
  }

  function at(l: number): Pt {
    if (l <= 0) return samples[0];
    let lo = 0;
    let hi = samples.length - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (samples[mid].len < l) lo = mid;
      else hi = mid;
    }
    const s0 = samples[lo];
    const s1 = samples[hi];
    const f = clamp((l - s0.len) / (s1.len - s0.len || 1));
    return { x: s0.x + (s1.x - s0.x) * f, y: s0.y + (s1.y - s0.y) * f };
  }

  return { d, total: len, pointLens, at };
}

export default function ThreadPrelude({ t, screen }: { t: number; screen: { w: number; h: number } }) {
  const { w: W, h: H } = screen;
  const wide = W >= 900;

  const layout = useMemo(() => {
    const xs = wide ? [0.34, 0.64, 0.32, 0.66, 0.36] : [0.09, 0.15, 0.08, 0.14, 0.09];
    const nodes = CHAPTERS.map((_, k) => ({ x: Math.max(22, W * xs[k]), y: H * 0.6 + k * H * 0.52 }));
    const last = nodes[LAST];
    const finalY = last.y + H * 0.42;
    const start = { x: W / 2, y: H * 0.43 };
    // swing right first, then plunge off the bottom-right corner
    const swing = { x: W * (wide ? 0.8 : 0.82), y: last.y + H * 0.28 };
    const end = { x: W * 0.94, y: finalY + H * 0.75 };
    const thread = buildThread([start, ...nodes, swing, end]);
    return { nodes, finalY, thread, camMax: finalY - H * 0.45 };
  }, [W, H, wide]);

  const { nodes, thread, finalY, camMax } = layout;
  const L = thread.pointLens; // [start, node0..node4, swing, end]

  /* ---------- HOW FAR THE THREAD HAS DRAWN ---------- */
  let drawn = 0;
  if (t >= EXIT[0]) {
    drawn = L[LAST + 1] + (thread.total - L[LAST + 1]) * easeInOut(prog(t, EXIT));
  } else {
    for (let k = 0; k <= LAST; k++) {
      if (t >= leaveAt(k)) drawn = L[k] + (L[k + 1] - L[k]) * easeInOut(prog(t, [leaveAt(k), arriveAt(k)]));
    }
  }
  const tip = thread.at(drawn);
  const camY = Math.min(camMax, Math.max(0, tip.y - H * 0.58));

  const titleOpacity = easeOut(prog(t, TITLE)) * (1 - clamp(camY / (H * 0.3)));
  const finalOpacity = easeOut(prog(t, FINAL_LINE));

  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{
        backgroundImage: "radial-gradient(rgba(185, 200, 218, 0.07) 1px, transparent 1.2px)",
        backgroundSize: "26px 26px",
        backgroundPosition: `0 ${-camY * 0.35}px`,
      }}
    >
      {/* TITLE */}
      <div
        className="pointer-events-none absolute inset-x-0 text-center"
        style={{ top: H * 0.3 - camY, opacity: titleOpacity, transform: "translateY(-50%)" }}
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-[var(--intro-muted)]">a short introduction</p>
        <h2 className="font-display mt-3 text-4xl font-semibold tracking-tight text-[var(--intro-text)] sm:text-6xl">
          Who is Ala&rsquo;a?
        </h2>
      </div>

      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="threadTip">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="35%" stopColor="var(--intro-blue-nile)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="var(--intro-blue-nile)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g transform={`translate(0 ${-camY})`}>
          {[
            { width: 12, opacity: 0.12 },
            { width: 2.5, opacity: 1 },
          ].map((s) => (
            <path
              key={s.width}
              d={thread.d}
              fill="none"
              stroke="var(--intro-blue-nile)"
              strokeWidth={s.width}
              strokeLinecap="round"
              strokeDasharray={`${drawn} ${thread.total + 10}`}
              opacity={drawn > 0 ? s.opacity : 0}
            />
          ))}

          {nodes.map((n, k) => {
            const q = t >= arriveAt(k) ? clamp((t - arriveAt(k)) / 1300) : -1;
            if (q < 0) return null;
            return (
              <g key={k}>
                <circle cx={n.x} cy={n.y} r={7 + q * 34} fill="none" stroke="var(--intro-blue-nile)" strokeWidth="1.2" opacity={(1 - q) * 0.8} />
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={6 * easeOut(clamp(q * 3))}
                  fill="var(--intro-bg)"
                  stroke="var(--intro-blue-nile)"
                  strokeWidth="2"
                />
                <circle cx={n.x} cy={n.y} r={2.2 * easeOut(clamp(q * 3))} fill="var(--intro-text)" />
              </g>
            );
          })}

          {drawn > 0 && drawn < thread.total && <circle cx={tip.x} cy={tip.y} r={16} fill="url(#threadTip)" />}
        </g>
      </svg>

      {/* CHAPTERS */}
      {nodes.map((n, k) => {
        const c = CHAPTERS[k];
        const appear = easeOut(clamp((t - arriveAt(k) + 150) / 700));
        const dim = k < LAST ? prog(t, [arriveAt(k + 1), arriveAt(k + 1) + 600]) : prog(t, EXIT);
        if (appear <= 0) return null;
        const onLeft = !wide || n.x < W / 2;
        const gap = wide ? 40 : 22;
        const maxWidth = wide ? Math.min(480, onLeft ? W * 0.95 - (n.x + gap) : n.x - gap - W * 0.05) : W - (n.x + gap) - 16;
        return (
          <div
            key={k}
            className="pointer-events-none absolute"
            style={{
              top: n.y - camY,
              ...(onLeft ? { left: n.x + gap } : { right: W - n.x + gap, textAlign: "right" }),
              maxWidth,
              opacity: appear * (1 - 0.72 * dim),
              transform: `translate(${(1 - appear) * (onLeft ? -14 : 14)}px, -50%)`,
            }}
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--intro-blue-nile)]">
              {String(k + 1).padStart(2, "0")} / {String(CHAPTERS.length).padStart(2, "0")}
            </p>
            <p className="font-display mt-2 text-2xl font-semibold leading-tight text-[var(--intro-text)] sm:text-4xl">
              {c.lead}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--intro-muted)] sm:text-base">
              {c.current && (
                <span className="mr-2 inline-flex translate-y-[-1px] items-center gap-1.5 rounded-full border border-[var(--intro-blue-nile)]/50 px-2 py-0.5 align-middle font-mono text-[9px] uppercase tracking-wider text-[var(--intro-blue-nile)]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--intro-blue-nile)]" />
                  Now
                </span>
              )}
              {c.detail}
            </p>
          </div>
        );
      })}

      {/* HANDOFF LINE */}
      <p
        className="font-display pointer-events-none absolute text-2xl italic text-[var(--intro-text)] sm:text-4xl"
        style={{
          top: finalY - camY,
          left: wide ? W * 0.1 : 20,
          maxWidth: wide ? W * 0.55 : W * 0.62,
          opacity: finalOpacity,
          transform: `translateY(calc(-50% + ${(1 - finalOpacity) * 12}px))`,
        }}
      >
        Every thread starts somewhere.
      </p>
    </div>
  );
}
