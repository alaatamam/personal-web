"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

const FOCUS = [
  "Data Science",
  "Machine Learning",
  "NLP",
  "Global Health",
  "Computational Medicine",
  "Biotech",
  "Civic Tech",
  "Boston",
];

const NAME_WORDS = ["Ala’a", "Tamam"];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  // -1..1 pointer position, written straight to CSS vars so the photos can
  // drift with the cursor without re-rendering anything
  function onPointerMove(e: React.PointerEvent) {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--px", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    el.style.setProperty("--py", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  }

  let letterIndex = 0;

  return (
    <section ref={ref} id="top" onPointerMove={onPointerMove} className="night relative overflow-hidden">
      {/* FOCUS TICKER */}
      <div className="marquee-wrap relative z-10 overflow-hidden border-b border-[var(--border)] py-3">
        <div className="marquee font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--intro-blue-nile)]">
          {[0, 1].map((copy) => (
            <span key={copy} aria-hidden={copy === 1} className="flex shrink-0">
              {FOCUS.map((f) => (
                <span key={f} className="flex items-center">
                  <span className="px-6">{f}</span>
                  <span className="text-[var(--muted-dim)]">&middot;</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* THE THREAD — picks up where the intro left off and winds down
          behind the hero, leaving at bottom-left where the page spine starts */}
      <svg
        className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {[
          { w: 10, o: 0.08 },
          { w: 2, o: 0.6 },
        ].map((s) => (
          <path
            key={s.w}
            d="M1010 60 C 860 110, 720 60, 660 220 S 700 560, 610 790 S 320 940, -10 985"
            fill="none"
            stroke="var(--intro-blue-nile)"
            strokeWidth={s.w}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            pathLength={1}
            opacity={s.o}
            className="draw-in"
          />
        ))}
      </svg>

      <div className="relative mx-auto grid max-w-6xl gap-14 px-6 pb-36 pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:pb-44 lg:pt-24">
        <div>
          <p className="fade-in font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--muted)]">
            Hello, I&rsquo;m
          </p>

          <h1 className="font-display mt-4 text-6xl font-semibold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            {NAME_WORDS.map((word) => (
              <span key={word} className="mr-[0.25em] inline-block whitespace-nowrap">
                {[...word].map((ch, i) => (
                  <span key={i} className="rise" style={{ animationDelay: `${120 + letterIndex++ * 45}ms` }}>
                    {ch}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <p
            className="fade-in font-display mt-6 text-2xl italic text-[var(--intro-blue-nile)] sm:text-3xl"
            style={{ animationDelay: "650ms" }}
          >
            Data scientist &amp; software engineer
          </p>

          <p
            className="fade-in mt-6 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg"
            style={{ animationDelay: "850ms" }}
          >
            A recent Northeastern University graduate, I am a data scientist and engineer interested in places where computation meets people, institutions and biology.
            My work has taken me from building data systems across 140+ countries at the United Nations to reconstructing nonprofit
            data infrastructure and using machine learning to study human health. I am drawn to problems that don&apos;t fit neatly
            into one discipline -- where truly good engineering requires an understanding of the world that data and systems exist in.
            Increasingly, that has pulled me towards computational medicine, global health and building technology that helps us understand complex human problems a little better.
          </p>

          <div
            className="fade-in mt-8 inline-flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--panel)] px-4 py-3"
            style={{ animationDelay: "1050ms" }}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--intro-blue-nile)] opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--intro-blue-nile)]" />
            </span>
            <p className="text-sm text-[var(--muted)]">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--intro-blue-nile)]">Now&nbsp;&nbsp;</span>
              Sr. Manager of Data Science &amp; Analytics,{" "}
              <span className="text-[var(--text)]">United Way of Massachusetts Bay</span>
            </p>
          </div>

          <div className="fade-in mt-8 flex flex-wrap gap-3" style={{ animationDelay: "1250ms" }}>
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--intro-blue-nile)] px-5 py-2.5 font-mono text-xs uppercase tracking-wide text-white transition hover:brightness-110"
            >
              See my work
              <span className="transition group-hover:translate-y-0.5">&darr;</span>
            </a>
            <Link
              href="/lab"
              className="rounded-full border border-[var(--intro-blue-nile)]/60 px-5 py-2.5 font-mono text-xs uppercase tracking-wide text-[var(--intro-blue-nile)] transition hover:bg-[var(--intro-blue-nile)] hover:text-white"
            >
              Ala&rsquo;a&rsquo;s Lab
            </Link>
            <a
              href="/Alaa_Tamam_Resume.docx"
              className="rounded-full border border-[var(--border)] px-5 py-2.5 font-mono text-xs uppercase tracking-wide text-[var(--muted)] transition hover:border-[var(--text)] hover:text-[var(--text)]"
            >
              Resume
            </a>
            <a
              href="mailto:tamamalaa22@gmail.com"
              className="rounded-full border border-[var(--border)] px-5 py-2.5 font-mono text-xs uppercase tracking-wide text-[var(--muted)] transition hover:border-[var(--text)] hover:text-[var(--text)]"
            >
              Email
            </a>
          </div>

          <p className="fade-in mt-8 max-w-md text-xs leading-relaxed text-[var(--muted-dim)]" style={{ animationDelay: "1450ms" }}>
            The rivers you watched meet on the way in are the Blue and White Nile at Khartoum &mdash;
            a small thread of home running through this site.
          </p>
        </div>

        {/* PHOTOS — each layer drifts a different distance with the cursor */}
        <div className="fade-in relative mx-auto w-72 pt-6 sm:w-80 lg:mx-0 lg:w-full lg:pt-12" style={{ animationDelay: "500ms" }}>
          <span
            className="font-arabic pointer-events-none absolute -top-8 right-0 z-0 select-none text-[7rem] leading-none text-[var(--intro-blue-nile)] opacity-[0.12] sm:text-[8rem] lg:-top-12 lg:text-[9rem]"
            style={{ transform: "translate(calc(var(--px, 0) * 8px), calc(var(--py, 0) * 6px))", transition: "transform 0.5s ease-out" }}
            aria-hidden="true"
          >
            آلاء
          </span>

          <div
            className="absolute bottom-0 right-0 z-10 w-[62%] translate-x-[16%] translate-y-[20%] lg:translate-x-[30%] lg:translate-y-[38%]"
          >
            <div style={{ transform: "translate(calc(var(--px, 0) * 20px), calc(var(--py, 0) * 16px))", transition: "transform 0.5s ease-out" }}>
              <div className="overflow-hidden rounded-2xl border border-[var(--border)] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] ring-1 ring-[var(--intro-blue-nile)]/30">
                <Image
                  src="/alaa-podium.jpg"
                  alt="Ala'a Tamam speaking on a panel for the White Nile Youth Association"
                  width={441}
                  height={700}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div
            className="relative z-20 w-[78%]"
            style={{ transform: "translate(calc(var(--px, 0) * -10px), calc(var(--py, 0) * -8px))", transition: "transform 0.5s ease-out" }}
          >
            <div
              aria-hidden="true"
              className="absolute -right-3 -top-3 h-full w-full rounded-2xl border-2 border-[var(--intro-blue-nile)]/70"
            />
            <div className="relative overflow-hidden rounded-2xl border border-[var(--border)] shadow-[0_30px_70px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src="/alaa-grad.jpg"
                alt="Ala'a Tamam at her Northeastern University graduation"
                width={880}
                height={1000}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* SCROLL CUE */}
      <a
        href="#work"
        className="absolute bottom-20 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--muted-dim)] transition hover:text-[var(--text)] lg:flex"
      >
        Scroll
        <span className="block h-10 w-px overflow-hidden bg-[var(--border)]">
          <span className="scroll-cue block h-full w-full bg-[var(--intro-blue-nile)]" />
        </span>
      </a>

      {/* RIVERBANK — a soft curve out of the night into the page */}
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 w-full sm:h-20"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 80 L0 46 C 240 6, 520 70, 800 38 S 1260 0, 1440 30 L1440 80 Z" fill="var(--bg)" />
      </svg>
    </section>
  );
}
