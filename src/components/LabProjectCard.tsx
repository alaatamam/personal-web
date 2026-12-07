"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import { TagRow } from "@/components/Tags";
import { labStatusLabel, type LabProject } from "@/lib/lab";

const accent: Record<LabProject["sector"], string> = {
  civic: "var(--civic)",
  academic: "var(--academic)",
  private: "var(--private)",
};

export default function LabProjectCard({
  project: p,
  index,
}: {
  project: LabProject;
  index: number;
}) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const hasLog = p.updates.length > 0;
  const tilt = index % 2 === 0 ? -0.6 : 0.6;
  const color = accent[p.sector];

  return (
    <Reveal
      className="lab-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        transform: hovered ? "translateY(-3px) rotate(0deg)" : `rotate(${tilt}deg)`,
        borderColor: `color-mix(in srgb, ${color} 35%, var(--border))`,
        boxShadow: hovered
          ? "0 20px 44px -20px rgba(14, 28, 47, 0.4)"
          : "0 14px 32px -20px rgba(14, 28, 47, 0.3)",
      }}
    >
      <span className="lab-pin" style={{ background: color }} aria-hidden="true" />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--muted-dim)]">
            Entry No. {String(index + 1).padStart(2, "0")}
          </p>
          <h3 className="font-display mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg font-semibold text-[var(--text)]">
            {p.title}
            {p.note && (
              <span
                className="rounded-full border px-2 py-0.5 font-mono text-[9px] font-normal uppercase tracking-wider"
                style={{ color, borderColor: `color-mix(in srgb, ${color} 50%, transparent)` }}
              >
                {p.note}
              </span>
            )}
          </h3>
        </div>
        <span
          className="lab-stamp"
          style={{ color, borderColor: color }}
        >
          {labStatusLabel[p.status]}
          {p.status === "active" && <span className="lab-stamp-dot" style={{ background: color }} />}
        </span>
      </div>

      <p className="mt-2 text-sm italic leading-relaxed text-[var(--muted)]">{p.oneLiner}</p>
      <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{p.description}</p>

      <TagRow tags={p.tech} />

      {p.links && (
        <div className="mt-3 flex flex-wrap gap-3 text-sm">
          {p.links.map((l) => (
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

      {hasLog && (
        <>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="relative z-10 mt-4 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wide transition"
            style={{ color }}
          >
            <span>{open ? "Collapse log" : `Field log · ${p.updates.length}`}</span>
            <svg
              viewBox="0 0 10 6"
              className="h-2 w-3"
              aria-hidden="true"
              style={{
                transform: open ? "rotate(180deg)" : "rotate(0deg)",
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

          <div className={`details-collapse ${open ? "expanded" : ""}`}>
            <div>
              <ul className="lab-log">
                {[...p.updates].sort((a, b) => b.date.localeCompare(a.date)).map((u) => (
                  <li
                    key={u.date + u.note.slice(0, 12)}
                    className="lab-log-entry"
                    style={{ "--lab-log-dot": color } as React.CSSProperties}
                  >
                    <p className="font-mono text-[10px] uppercase tracking-wide text-[var(--muted-dim)]">
                      {u.date}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{u.note}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </>
      )}
    </Reveal>
  );
}
