"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import { TagRow } from "@/components/Tags";
import type { Entry } from "@/lib/entries";

/* the first project runs full width as the feature; the rest pair up.
   older civic projects sit folded away underneath */
export default function ProjectShowcase({ items, pastItems = [] }: { items: Entry[]; pastItems?: Entry[] }) {
  const [pastOpen, setPastOpen] = useState(false);

  return (
    <>
      <div className="grid gap-5 md:grid-cols-2">
        {items.map((e, i) => (
          <ProjectCard key={e.id} entry={e} index={i} feature={i === 0} />
        ))}
      </div>

      {pastItems.length > 0 && (
        <div className="mt-12 border-t border-[var(--border)] pt-6">
          <button
            type="button"
            onClick={() => setPastOpen((v) => !v)}
            aria-expanded={pastOpen}
            aria-controls="past-civic-projects"
            className="group flex w-full items-center justify-between gap-4 text-left"
          >
            <span>
              <span className="font-display text-xl font-semibold tracking-tight text-[var(--text)] sm:text-2xl">
                Civic-minded past projects
              </span>
              <span className="mt-1 block text-sm text-[var(--muted-dim)]">
                Software for nonprofits, Congress and campus safety &middot; {pastItems.length} projects
              </span>
            </span>
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition group-hover:border-[var(--civic)] group-hover:text-[var(--civic)]"
              style={{ transform: pastOpen ? "rotate(180deg)" : "none", transition: "transform 0.35s ease" }}
            >
              &darr;
            </span>
          </button>

          <div id="past-civic-projects" className={`details-collapse ${pastOpen ? "expanded" : ""}`}>
            <div>
              <div className="-mx-2 grid gap-5 px-2 pb-8 pt-8 md:grid-cols-2">
                {pastItems.map((e, i) => (
                  <ProjectCard key={e.id} entry={e} index={items.length + i} feature={false} />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function ProjectCard({ entry: e, index, feature }: { entry: Entry; index: number; feature: boolean }) {
  const [open, setOpen] = useState(false);

  function onPointerMove(ev: React.PointerEvent<HTMLDivElement>) {
    const r = ev.currentTarget.getBoundingClientRect();
    ev.currentTarget.style.setProperty("--mx", `${ev.clientX - r.left}px`);
    ev.currentTarget.style.setProperty("--my", `${ev.clientY - r.top}px`);
  }

  return (
    <Reveal delay={index * 90} className={feature ? "md:col-span-2" : ""}>
      <div
        onPointerMove={onPointerMove}
        className="spotlight group h-full rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-6 transition duration-300 hover:-translate-y-1 hover:border-[var(--civic)]/40 hover:shadow-[0_30px_60px_-30px_rgba(31,86,179,0.35)] sm:p-8"
      >
        <div className={feature ? "grid gap-8 lg:grid-cols-[1fr_280px]" : ""}>
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--muted-dim)]">
              Project {String(index + 1).padStart(2, "0")}
            </span>

            <h3 className={`font-display mt-5 font-semibold tracking-tight text-[var(--text)] ${feature ? "text-4xl sm:text-5xl" : "text-3xl"}`}>
              {e.title}
            </h3>
            <p className="mt-1 text-sm text-[var(--muted-dim)]">{e.org}</p>

            {!feature && e.highlight && <Highlight h={e.highlight} />}

            <p className="mt-5 text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]">{e.desc}</p>

            {e.bullets && (
              <>
                <div className={`details-collapse ${open ? "expanded" : ""}`}>
                  <div>
                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--muted)]">
                      {e.bullets.map((b) => (
                        <li key={b} className="flex gap-3">
                          <span aria-hidden="true" className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--civic)]" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen((v) => !v)}
                  aria-expanded={open}
                  className="mt-4 font-mono text-[11px] uppercase tracking-wide text-[var(--civic)] underline-offset-4 hover:underline"
                >
                  {open ? "Show less" : "How I built it"}
                </button>
              </>
            )}

            {e.links && (
              <div className="mt-5 flex flex-wrap gap-2">
                {e.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--text)] transition hover:border-[var(--civic)] hover:text-[var(--civic)]"
                  >
                    {l.label} <span aria-hidden="true">&#8599;</span>
                  </a>
                ))}
              </div>
            )}

            <TagRow tags={e.tech} />
          </div>

          {feature && e.highlight && (
            <div className="flex flex-col justify-center rounded-2xl bg-[var(--civic)] p-6 text-white">
              <p className="font-display text-5xl font-semibold tracking-tight sm:text-6xl">{e.highlight.value}</p>
              <p className="mt-2 text-sm text-white/80">{e.highlight.label}</p>
            </div>
          )}
        </div>
      </div>
    </Reveal>
  );
}

function Highlight({ h }: { h: { value: string; label: string } }) {
  return (
    <p className="mt-5 flex items-baseline gap-3 border-l-2 border-[var(--civic)] pl-3">
      <span className="font-display text-2xl font-semibold text-[var(--civic)]">{h.value}</span>
      <span className="text-xs text-[var(--muted)]">{h.label}</span>
    </p>
  );
}
