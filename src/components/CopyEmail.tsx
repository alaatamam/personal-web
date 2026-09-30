"use client";

import { useState } from "react";

const EMAIL = "tamamalaa22@gmail.com";

export default function CopyEmail() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={copy}
        className="group inline-flex items-center gap-3 rounded-full border border-[var(--intro-blue-nile)]/60 py-2 pl-6 pr-2 text-left transition hover:border-[var(--intro-blue-nile)]"
      >
        <span className="font-display text-xl text-[var(--text)] sm:text-3xl">{EMAIL}</span>
        <span
          className="rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-wide transition"
          style={{
            background: copied ? "var(--intro-white-nile)" : "var(--intro-blue-nile)",
            color: copied ? "var(--intro-bg)" : "#fff",
          }}
          aria-live="polite"
        >
          {copied ? "Copied" : "Copy"}
        </span>
      </button>
      <a
        href={`mailto:${EMAIL}`}
        className="font-mono text-[11px] uppercase tracking-wide text-[var(--muted)] underline-offset-4 hover:text-[var(--text)] hover:underline"
      >
        or open in mail &#8599;
      </a>
    </div>
  );
}
