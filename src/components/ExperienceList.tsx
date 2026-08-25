"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import { MiniBloom } from "@/components/Motifs";
import { SectorTag, TagRow } from "@/components/Tags";
import type { Entry } from "@/lib/entries";

export default function ExperienceList({ items }: { items: Entry[] }) {
  return (
    <>
      {items.map((e) => (
        <ExperienceCard key={e.id} entry={e} />
      ))}
    </>
  );
}

function ExperienceCard({ entry: e }: { entry: Entry }) {
  const [expanded, setExpanded] = useState(false);
  const hasDetails = Boolean(e.bullets && e.bullets.length);

  return (
    <Reveal className={`panel sector-${e.sector} p-5`}>
      <MiniBloom
        className="mini-bloom pointer-events-none absolute bottom-4 left-4 h-5 w-5"
        style={{ color: `var(--${e.sector})` }}
      />
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-medium text-[var(--text)]">{e.title}</h3>
            {e.current && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--civic)]/40 bg-[var(--civic-dim)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-[var(--civic)]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--civic)]" />
                Current
              </span>
            )}
          </div>
          <p className="mt-0.5 text-sm text-[var(--muted)]">{e.org}</p>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          {!e.roles && e.time && (
            <span className="font-mono text-xs text-[var(--muted-dim)]">{e.time}</span>
          )}
          <SectorTag sector={e.sector} />
        </div>
      </div>

      {e.roles && (
        <ul className="mt-3 space-y-1">
          {e.roles.map((r) => (
            <li
              key={r.title}
              className="flex flex-wrap items-baseline justify-between gap-x-3 border-l-2 border-[var(--border)] pl-3 text-xs"
            >
              <span className="text-[var(--muted)]">{r.title}</span>
              <span className="font-mono text-[var(--muted-dim)]">{r.time}</span>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{e.desc}</p>

      {hasDetails && (
        <>
          <div className={`details-collapse ${expanded ? "expanded" : ""}`}>
            <div>
              <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-[var(--muted)]">
                {e.bullets!.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="relative z-10 mt-3 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wide text-[var(--civic)] transition hover:text-[var(--text)]"
          >
            <span>{expanded ? "Hide details" : "View details"}</span>
            <svg
              viewBox="0 0 10 6"
              className="h-2 w-3"
              aria-hidden="true"
              style={{
                transform: expanded ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.3s ease",
              }}
            >
              <path
                d="M1 1l4 4 4-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </>
      )}

      {e.links && (
        <div className="mt-3 flex flex-wrap gap-3 text-sm">
          {e.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--civic)] underline underline-offset-4 hover:text-[var(--text)]"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}

      <TagRow tags={e.tech} />
    </Reveal>
  );
}
