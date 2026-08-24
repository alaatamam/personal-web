"use client";

import { useEffect, useState } from "react";
import Hibiscus from "@/components/Hibiscus";

const BLOOM_MS = 3700;
const REVEAL_MS = 1100;

type Phase = "closed" | "blooming" | "revealing" | "done";

export default function IntroGate({ children }: { children: React.ReactNode }) {
  const [gateActive, setGateActive] = useState(false);
  const [phase, setPhase] = useState<Phase>("closed");

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("hibiscus-gate-v3");
    if (reducedMotion || seen) return;

    const t = setTimeout(() => setGateActive(true), 0);
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, []);

  function handleOpen() {
    if (phase !== "closed") return;
    setPhase("blooming");
    setTimeout(() => {
      setPhase("revealing");
      document.body.style.overflow = "";
      sessionStorage.setItem("hibiscus-gate-v3", "1");
    }, BLOOM_MS);
    setTimeout(() => {
      setPhase("done");
    }, BLOOM_MS + REVEAL_MS);
  }

  function handleSkip() {
    setPhase("done");
    document.body.style.overflow = "";
    sessionStorage.setItem("hibiscus-gate-v3", "1");
  }

  const revealed = !gateActive || phase === "revealing" || phase === "done";

  return (
    <>
      {gateActive && phase !== "done" && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-[var(--bg)]"
          style={{
            opacity: phase === "revealing" ? 0 : 1,
            pointerEvents: phase === "revealing" ? "none" : "auto",
            transition: `opacity ${REVEAL_MS}ms ease`,
          }}
        >
          <button
            type="button"
            onClick={handleSkip}
            className="absolute right-5 top-5 rounded-lg border border-[var(--border)] px-3 py-1.5 font-mono text-[10px] uppercase tracking-wide text-[var(--muted-dim)] transition hover:border-[var(--civic)] hover:text-[var(--text)]"
            style={{
              opacity: phase === "revealing" ? 0 : 1,
              pointerEvents: phase === "revealing" ? "none" : "auto",
              transition: "opacity 0.3s ease",
            }}
          >
            Skip intro
          </button>

          <div
            style={{
              transform: phase === "revealing" ? "scale(4.5)" : "scale(1)",
              transition: `transform ${REVEAL_MS}ms cubic-bezier(0.4, 0, 1, 1)`,
            }}
          >
            <button
              type="button"
              onClick={handleOpen}
              aria-label={phase === "closed" ? "Open the bloom to enter the site" : "Bloom opening"}
              className="rounded-full p-4"
              style={{ cursor: phase === "closed" ? "pointer" : "default" }}
            >
              <Hibiscus bloom={phase !== "closed"} className="h-64 w-64 sm:h-80 sm:w-80 lg:h-96 lg:w-96" />
            </button>
          </div>

          <p
            className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--muted-dim)]"
            style={{
              opacity: phase === "closed" ? 1 : 0,
              transition: "opacity 0.5s ease",
            }}
          >
            Click to open
          </p>
        </div>
      )}

      <div
        style={{
          opacity: revealed ? 1 : 0,
          transform: revealed ? "scale(1)" : "scale(0.94)",
          transition: `opacity ${REVEAL_MS}ms ease, transform ${REVEAL_MS + 100}ms cubic-bezier(0.16, 1, 0.3, 1)`,
        }}
      >
        {children}
      </div>
    </>
  );
}
