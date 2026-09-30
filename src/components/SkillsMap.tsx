"use client";

import { useState } from "react";
import type { Entry } from "@/lib/entries";

export type SkillGroup = { label: string; items: string[] };

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9+#]/g, "");

/* every skill chip is shaded by how many roles and projects list it, and
   clicking one shows exactly where it was used */
export default function SkillsMap({ groups, entries }: { groups: SkillGroup[]; entries: Entry[] }) {
  const [selected, setSelected] = useState("Python");

  const usedIn = (skill: string) => entries.filter((e) => e.tech.some((t) => norm(t) === norm(skill)));
  const uses = usedIn(selected);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
      <div className="space-y-7">
        {groups.map((g) => (
          <div key={g.label}>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--muted-dim)]">{g.label}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {g.items.map((skill) => {
                const n = usedIn(skill).length;
                const on = skill === selected;
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => setSelected(skill)}
                    aria-pressed={on}
                    className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-xs transition duration-200 hover:-translate-y-0.5"
                    style={{
                      borderColor: on ? "var(--civic)" : n ? `color-mix(in srgb, var(--civic) ${18 + n * 8}%, var(--border))` : "var(--border)",
                      background: on ? "var(--civic)" : n ? `color-mix(in srgb, var(--civic) ${Math.min(34, n * 6)}%, transparent)` : "transparent",
                      color: on ? "#fff" : n >= 4 ? "var(--text)" : "var(--muted)",
                    }}
                  >
                    {skill}
                    {n > 0 && <span className={on ? "text-white/70" : "text-[var(--muted-dim)]"}>{n}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
        <p className="flex items-center gap-2 text-xs text-[var(--muted-dim)]">
          <span className="flex">
            {[0, 12, 24, 34].map((pct) => (
              <span
                key={pct}
                className="h-3 w-5 first:rounded-l-full last:rounded-r-full"
                style={{ background: `color-mix(in srgb, var(--civic) ${pct}%, var(--panel))` }}
              />
            ))}
          </span>
          Darker means it shows up in more of my roles and projects. Click any skill.
        </p>
      </div>

      <div className="lg:sticky lg:top-28 lg:self-start">
        <div key={selected} className="swap-in rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-6 shadow-[0_24px_50px_-30px_rgba(14,28,47,0.3)] sm:p-7">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--muted-dim)]">Where I&rsquo;ve used it</p>
          <p className="font-display mt-2 text-3xl font-semibold text-[var(--text)]">{selected}</p>
          {uses.length ? (
            <>
              <p className="mt-1 text-sm text-[var(--muted)]">
                in {uses.length} {uses.length === 1 ? "role or project" : "roles and projects"}
              </p>
              <ul className="mt-5 space-y-3">
                {uses.map((e) => (
                  <li key={e.id} className="flex gap-3">
                    <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: `var(--${e.sector})` }} />
                    <span>
                      <span className="block text-sm font-medium text-[var(--text)]">{e.title}</span>
                      <span className="block text-xs text-[var(--muted-dim)]">{e.org}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
              Part of my toolkit, though it isn&rsquo;t tagged on any of the roles or projects listed here.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
