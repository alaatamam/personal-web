"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const LINKS = [
  { id: "work", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "beyond", label: "Beyond" },
  { id: "toolbox", label: "Toolbox" },
  { id: "contact", label: "Contact" },
];

/* appears once the hero has scrolled away, and tracks which section
   is being read */
export default function FloatingNav() {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let raf = 0;
    function onScroll() {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setVisible(window.scrollY > window.innerHeight * 0.75);
        let current: string | null = null;
        for (const l of LINKS) {
          const el = document.getElementById(l.id);
          if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = l.id;
        }
        setActive(current);
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <nav
      aria-label="Sections"
      className="fixed left-1/2 top-4 z-40 max-w-[calc(100vw-1.5rem)] transition-all duration-500"
      style={{
        opacity: visible ? 1 : 0,
        transform: `translate(-50%, ${visible ? 0 : -16}px)`,
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <div className="flex items-center gap-1 overflow-x-auto rounded-full border border-[var(--border)] bg-[var(--bg)]/80 p-1 shadow-[0_16px_40px_-20px_rgba(14,28,47,0.45)] backdrop-blur-md">
        <a
          href="#top"
          aria-label="Back to top"
          className="font-display hidden shrink-0 rounded-full px-3 py-1.5 text-sm font-semibold text-[var(--text)] sm:block"
        >
          AT
        </a>
        {LINKS.map((l) => {
          const on = active === l.id;
          return (
            <a
              key={l.id}
              href={`#${l.id}`}
              aria-current={on ? "true" : undefined}
              className="shrink-0 rounded-full px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wide transition-colors duration-300 sm:px-3 sm:text-[11px]"
              style={{
                background: on ? "var(--civic)" : "transparent",
                color: on ? "#fff" : "var(--muted)",
              }}
            >
              {l.label}
            </a>
          );
        })}
        <Link
          href="/lab"
          className="hidden shrink-0 rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-wide text-[var(--civic)] transition hover:bg-[var(--civic-dim)] sm:block"
        >
          Lab
        </Link>
      </div>
    </nav>
  );
}
