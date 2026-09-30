"use client";

import { useState } from "react";
import { TagRow } from "@/components/Tags";
import { sectorLabel, type Entry, type Sector } from "@/lib/entries";

type Filter = "all" | Sector;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "civic", label: sectorLabel.civic },
  { id: "academic", label: sectorLabel.academic },
  { id: "private", label: sectorLabel.private },
];

/** "Jul 2025 – Present" for multi-role entries, the plain time otherwise */
function timeSpan(e: Entry) {
  if (e.roles?.length) {
    const start = e.roles[e.roles.length - 1].time.split(" – ")[0];
    const end = e.roles[0].time.split(" – ")[1] ?? "";
    return `${start} – ${end}`;
  }
  return e.time ?? "";
}

export default function ExperienceExplorer({ items }: { items: Entry[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [activeId, setActiveId] = useState(items[0]?.id);

  const visible = filter === "all" ? items : items.filter((e) => e.sector === filter);
  const active = visible.find((e) => e.id === activeId) ?? visible[0];
  const activeIndex = active ? visible.indexOf(active) : -1;

  function step(delta: number) {
    const next = visible[(activeIndex + delta + visible.length) % visible.length];
    if (next) setActiveId(next.id);
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter experience by sector">
        {FILTERS.map((f) => {
          const count = f.id === "all" ? items.length : items.filter((e) => e.sector === f.id).length;
          const on = filter === f.id;
          const color = f.id === "all" ? "var(--text)" : `var(--${f.id})`;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              aria-pressed={on}
              className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wide transition"
              style={{
                borderColor: on ? color : "var(--border)",
                background: on ? color : "transparent",
                color: on ? "var(--bg)" : "var(--muted)",
              }}
            >
              {f.label}
              <span className="opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        {/* TIMELINE */}
        <ol className="relative">
          <span className="absolute bottom-3 left-[7px] top-3 w-px bg-[var(--border)]" aria-hidden="true" />
          {visible.map((e) => {
            const on = e.id === active?.id;
            return (
              <li key={e.id} className="relative">
                <button
                  type="button"
                  onClick={() => setActiveId(e.id)}
                  aria-expanded={on}
                  className="group relative block w-full py-3 pl-9 pr-2 text-left"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-[1.15rem] h-[15px] w-[15px] rounded-full border-2 transition-all duration-300"
                    style={{
                      borderColor: `var(--${e.sector})`,
                      background: on ? `var(--${e.sector})` : "var(--bg)",
                      boxShadow: on ? `0 0 0 5px color-mix(in srgb, var(--${e.sector}) 18%, transparent)` : "none",
                    }}
                  />
                  <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted-dim)]">
                    {timeSpan(e)}
                  </span>
                  <span
                    className="mt-1 block font-medium leading-snug transition-colors"
                    style={{ color: on ? "var(--text)" : "var(--muted)" }}
                  >
                    {e.title}
                    {e.current && (
                      <span className="ml-2 inline-flex translate-y-[-2px] items-center gap-1 rounded-full bg-[var(--civic-dim)] px-2 py-0.5 align-middle font-mono text-[9px] uppercase tracking-wide text-[var(--civic)]">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--civic)]" />
                        Now
                      </span>
                    )}
                  </span>
                  <span className="mt-0.5 block text-sm text-[var(--muted-dim)] transition-colors group-hover:text-[var(--muted)]">
                    {e.org}
                  </span>
                </button>

                {/* phones get the detail inline, under the role they tapped */}
                {on && (
                  <div className="swap-in pb-4 pl-9 lg:hidden">
                    <Detail entry={e} />
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        {/* DETAIL PANEL */}
        <div className="hidden lg:block">
          {active && (
            <div className="sticky top-28">
              <div key={active.id} className="swap-in">
                <Detail entry={active} />
              </div>
              <div className="mt-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-wide text-[var(--muted-dim)]">
                <span>
                  {String(activeIndex + 1).padStart(2, "0")} / {String(visible.length).padStart(2, "0")}
                </span>
                <div className="flex gap-2">
                  {[
                    { d: -1, label: "Previous role", glyph: "←" },
                    { d: 1, label: "Next role", glyph: "→" },
                  ].map((b) => (
                    <button
                      key={b.d}
                      type="button"
                      onClick={() => step(b.d)}
                      aria-label={b.label}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-sm transition hover:border-[var(--civic)] hover:text-[var(--civic)]"
                    >
                      {b.glyph}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Detail({ entry: e }: { entry: Entry }) {
  return (
    <article
      className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 shadow-[0_24px_50px_-30px_rgba(14,28,47,0.35)] sm:p-7"
      style={{ borderTop: `3px solid var(--${e.sector})` }}
    >
      <span
        className={`rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide tag-${e.sector}`}
      >
        {sectorLabel[e.sector]}
      </span>
      <h3 className="font-display mt-4 text-2xl font-semibold leading-tight text-[var(--text)]">{e.title}</h3>
      <p className="mt-1 text-sm text-[var(--muted)]">{e.org}</p>

      {e.roles && (
        <ul className="mt-4 space-y-1.5">
          {e.roles.map((r) => (
            <li
              key={r.title}
              className="flex flex-wrap items-baseline justify-between gap-x-3 border-l-2 pl-3 text-xs"
              style={{ borderColor: `var(--${e.sector})` }}
            >
              <span className="text-[var(--muted)]">{r.title}</span>
              <span className="font-mono text-[var(--muted-dim)]">{r.time}</span>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-4 text-sm leading-relaxed text-[var(--text)]/85">{e.desc}</p>

      {e.bullets && (
        <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--muted)]">
          {e.bullets.map((b) => (
            <li key={b} className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ background: `var(--${e.sector})` }}
              />
              {b}
            </li>
          ))}
        </ul>
      )}

      <TagRow tags={e.tech} />
    </article>
  );
}
