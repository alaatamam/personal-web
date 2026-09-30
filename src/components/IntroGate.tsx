"use client";

import { useCallback, useEffect, useState } from "react";
import IntroSequence from "@/components/IntroSequence";

const REVEAL_MS = 1100;
const SEEN_KEY = "intro-v2";

type Phase = "playing" | "revealing" | "done";

function markSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {}
}

// lets page CSS hold its entrance animations until the intro hands off
function setIntroFlag(playing: boolean) {
  if (playing) document.documentElement.dataset.intro = "playing";
  else delete document.documentElement.dataset.intro;
}

export default function IntroGate({ children }: { children: React.ReactNode }) {
  const [gateActive, setGateActive] = useState(false);
  const [phase, setPhase] = useState<Phase>("playing");

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {}
    if (reducedMotion || seen) return;

    const t = setTimeout(() => setGateActive(true), 0);
    document.body.style.overflow = "hidden";
    setIntroFlag(true);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
      setIntroFlag(false);
    };
  }, []);

  const handleFinish = useCallback(() => {
    setPhase("revealing");
    document.body.style.overflow = "";
    setIntroFlag(false);
    markSeen();
    setTimeout(() => setPhase("done"), REVEAL_MS);
  }, []);

  const handleSkip = useCallback(() => {
    setPhase("done");
    document.body.style.overflow = "";
    setIntroFlag(false);
    markSeen();
  }, []);

  useEffect(() => {
    if (!gateActive || phase === "done") return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") handleSkip();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [gateActive, phase, handleSkip]);

  const revealed = !gateActive || phase === "revealing" || phase === "done";

  return (
    <>
      {gateActive && phase !== "done" && (
        <div
          className="fixed inset-0 z-50 bg-[var(--intro-bg)]"
          role="dialog"
          aria-label="Intro: who is Ala'a, and the Blue and White Nile meeting at Khartoum"
          style={{
            opacity: phase === "revealing" ? 0 : 1,
            pointerEvents: phase === "revealing" ? "none" : "auto",
            transform: phase === "revealing" ? "scale(1.06)" : "scale(1)",
            transition: `opacity ${REVEAL_MS}ms ease, transform ${REVEAL_MS}ms cubic-bezier(0.4, 0, 1, 1)`,
          }}
        >
          <IntroSequence onFinish={handleFinish} />

          <button
            type="button"
            onClick={handleSkip}
            className="absolute right-5 top-5 z-10 rounded-lg border border-[var(--intro-border)]/40 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wide text-[var(--intro-muted)] transition hover:border-[var(--intro-text)] hover:text-[var(--intro-text)]"
          >
            Skip intro
          </button>
        </div>
      )}

      <div
        style={{
          opacity: revealed ? 1 : 0,
          // "none" rather than scale(1): any transform would trap the fixed nav inside this wrapper
          transform: revealed ? "none" : "scale(0.97)",
          transition: `opacity ${REVEAL_MS}ms ease, transform ${REVEAL_MS + 100}ms cubic-bezier(0.16, 1, 0.3, 1)`,
        }}
      >
        {children}
      </div>
    </>
  );
}
