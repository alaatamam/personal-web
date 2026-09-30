"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ThreadPrelude, { PRELUDE_BEATS, PRELUDE_FADE, PRELUDE_HANDOFF } from "@/components/ThreadPrelude";
import NileIntro, { NILE_BEATS, NILE_INTRO_MS } from "@/components/NileIntro";
import { prog } from "@/lib/motion";

/* one clock for the whole intro: the "who is Ala'a" thread, then the Nile
   scene starting underneath it as the thread swings off-screen */
const TOTAL = PRELUDE_HANDOFF + NILE_INTRO_MS;
const BEATS = [...PRELUDE_BEATS, ...NILE_BEATS.map((b) => b + PRELUDE_HANDOFF)];

export default function IntroSequence({ onFinish }: { onFinish: () => void }) {
  const [t, setT] = useState(0);
  const [screen, setScreen] = useState({ w: 1280, h: 800 });
  const elapsed = useRef(0);
  const finished = useRef(false);

  useEffect(() => {
    function measure() {
      setScreen({ w: window.innerWidth, h: window.innerHeight });
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    function tick(now: number) {
      // clamp the step so a backgrounded tab resumes where it left off
      // instead of jumping straight to the end
      elapsed.current += Math.min(50, now - last);
      last = now;
      setT(elapsed.current);
      if (elapsed.current >= TOTAL) {
        if (!finished.current) {
          finished.current = true;
          onFinish();
        }
        return;
      }
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onFinish]);

  // jump to the next beat of the story, for anyone who reads faster
  const advance = useCallback(() => {
    const next = BEATS.find((b) => b > elapsed.current + 80);
    elapsed.current = next ?? TOTAL;
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "Enter") {
        e.preventDefault();
        advance();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [advance]);

  const preludeOpacity = 1 - prog(t, PRELUDE_FADE);

  return (
    <div className="absolute inset-0 cursor-pointer select-none" onClick={advance}>
      {t >= PRELUDE_HANDOFF && <NileIntro t={t - PRELUDE_HANDOFF} screen={screen} />}
      {preludeOpacity > 0 && (
        <div className="absolute inset-0" style={{ opacity: preludeOpacity }}>
          <ThreadPrelude t={t} screen={screen} />
        </div>
      )}

      <p className="pointer-events-none absolute bottom-5 left-5 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--intro-muted)] opacity-60">
        <span className="hidden sm:inline">Click or → to move ahead · Esc to skip</span>
        <span className="sm:hidden">Tap to move ahead</span>
      </p>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[var(--intro-border)]/10" aria-hidden="true">
        <div className="h-full bg-[var(--intro-blue-nile)]" style={{ width: `${Math.min(1, t / TOTAL) * 100}%` }} />
      </div>
    </div>
  );
}
