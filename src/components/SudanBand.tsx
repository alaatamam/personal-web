"use client";

import SectionHeader from "@/components/SectionHeader";
import { TagRow } from "@/components/Tags";
import { useCountUp } from "@/lib/useCountUp";
import type { Entry } from "@/lib/entries";
import { SUDAN_OUTLINE, WHITE_NILE, BLUE_NILE, MAIN_NILE, KHARTOUM, SUDAN_BOUNDS } from "@/lib/sudanGeo";

// 25.35°E 13.63°N, in the same projection as lib/sudanGeo
const EL_FASHER = { x: 180.7, y: 438.5 };
const PAD = 30;

export default function SudanBand({ entry: e }: { entry: Entry }) {
  const { ref, progress, value } = useCountUp(5000, 2400);

  return (
    <section id="beyond" className="night relative scroll-mt-20 overflow-hidden">
      <Bank flip />

      <div ref={ref} className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 py-28 sm:py-32 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <SectionHeader index="03" kicker="Beyond the day job" title="For home" />

          <h3 className="font-display mt-8 text-2xl font-semibold text-[var(--text)]">{e.title}</h3>
          <p className="mt-1 text-sm text-[var(--muted)]">{e.org}</p>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[var(--muted)]">{e.desc}</p>

          <div className="mt-8 flex flex-wrap items-end gap-x-6 gap-y-2">
            <p className="font-display text-6xl font-semibold tracking-tight text-[var(--intro-blue-nile)] sm:text-7xl">
              ${value.toLocaleString()}+
            </p>
            <p className="max-w-[14rem] pb-2 text-sm text-[var(--muted)]">raised for Sudan relief across two charity galas</p>
          </div>

          {e.links && (
            <div className="mt-6 flex flex-wrap gap-2">
              {e.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--intro-blue-nile)]/60 px-4 py-1.5 text-sm text-[var(--intro-blue-nile)] transition hover:bg-[var(--intro-blue-nile)] hover:text-white"
                >
                  {l.label} <span aria-hidden="true">&#8599;</span>
                </a>
              ))}
            </div>
          )}

          <TagRow tags={e.tech} />
        </div>

        <figure>
          <svg
            viewBox={`${SUDAN_BOUNDS.x - PAD} ${SUDAN_BOUNDS.y - PAD} ${SUDAN_BOUNDS.w + PAD * 2} ${SUDAN_BOUNDS.h + PAD * 2}`}
            className="h-auto w-full"
            role="img"
            aria-label="Map of Sudan with the Blue and White Nile meeting at Khartoum, and El Fasher marked in North Darfur"
          >
            <path d={SUDAN_OUTLINE} fill="var(--intro-land)" stroke="var(--intro-border)" strokeOpacity={0.45} strokeWidth={2} strokeLinejoin="round" />
            {[
              { d: WHITE_NILE, c: "var(--intro-white-nile)", delay: 0 },
              { d: BLUE_NILE, c: "var(--intro-blue-nile)", delay: 0 },
              { d: MAIN_NILE, c: "var(--intro-nile)", delay: 0.35 },
            ].map((r) => {
              const p = Math.min(1, Math.max(0, (progress - r.delay) / (1 - r.delay)));
              return (
                <path
                  key={r.c}
                  d={r.d}
                  fill="none"
                  stroke={r.c}
                  strokeWidth={4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength={1}
                  strokeDasharray="1 1"
                  strokeDashoffset={1 - p}
                />
              );
            })}

            <MapPin at={KHARTOUM} label="Khartoum" color="#ffffff" anchor="end" show={progress > 0.45} />
            <MapPin at={EL_FASHER} label="El Fasher" color="var(--intro-blue-nile)" anchor="start" show={progress > 0.7} pulse />
          </svg>
          <figcaption className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--muted-dim)]">
            Khartoum, where the Niles meet &middot; El Fasher, North Darfur
          </figcaption>
        </figure>
      </div>

      <Bank />
    </section>
  );
}

function MapPin({
  at,
  label,
  color,
  anchor,
  show,
  pulse,
}: {
  at: { x: number; y: number };
  label: string;
  color: string;
  anchor: "start" | "end";
  show: boolean;
  pulse?: boolean;
}) {
  return (
    <g style={{ opacity: show ? 1 : 0, transition: "opacity 0.6s ease" }}>
      {pulse && <circle cx={at.x} cy={at.y} r={10} fill={color} className="map-ping" />}
      <circle cx={at.x} cy={at.y} r={8} fill={color} stroke="var(--intro-bg)" strokeWidth={3} />
      <text
        x={at.x + (anchor === "start" ? 18 : -18)}
        y={at.y + 7}
        textAnchor={anchor}
        fontSize={22}
        letterSpacing={2}
        fill="var(--intro-text)"
        fontFamily="var(--font-jetbrains-mono), monospace"
      >
        {label.toUpperCase()}
      </text>
    </g>
  );
}

/* a riverbank curve joining this band to the light page above or below */
function Bank({ flip }: { flip?: boolean }) {
  return (
    <svg
      className={`pointer-events-none absolute inset-x-0 h-12 w-full sm:h-16 ${flip ? "top-0 rotate-180" : "bottom-0"}`}
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0 80 L0 40 C 300 0, 600 72, 940 36 S 1320 10, 1440 44 L1440 80 Z" fill="var(--bg)" />
    </svg>
  );
}
