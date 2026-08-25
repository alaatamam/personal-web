import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { Qamar, MiniBloom } from "@/components/Motifs";
import { entries, type Entry } from "@/lib/entries";
import { SectorTag, TagRow } from "@/components/Tags";
import IntroGate from "@/components/IntroGate";
import Metrics, { type Metric } from "@/components/Metrics";
import ScrollSpine from "@/components/ScrollSpine";
import ClosingBloom from "@/components/ClosingBloom";
import ExperienceList from "@/components/ExperienceList";

/* ---------- DATA ---------- */

const metrics: Metric[] = [
  { label: "Countries reached", target: 140, context: "SDG dashboards, UNDCO", fill: 70, dots: true },
  { label: "Records deduplicated", target: 32000, suffix: "+", context: "United Way of Mass Bay", fill: 85 },
  { label: "Live users served", target: 60000, suffix: "+", context: "Code4Community apps", fill: 95 },
  { label: "Biotech products catalogued", target: 2000, suffix: "+", context: "across 400+ startups", fill: 60 },
  { label: "Raised for Sudan relief", target: 5000, prefix: "$", suffix: "+", context: "two charity galas", fill: 50 },
];

const spineSections = [
  { id: "experience" },
  { id: "projects" },
  { id: "sidequests" },
  { id: "coursework" },
  { id: "skills" },
  { id: "resume" },
];

const skills: { label: string; items: string[] }[] = [
  { label: "Languages", items: ["Python", "Java", "JavaScript", "TypeScript", "R", "Bash", "Perl", "C++", "SQL", "PowerQuery"] },
  { label: "Tools & Platforms", items: ["Git", "Docker", "AWS", "Databricks", "Azure", "Matlab", "Power BI", "Tableau"] },
  { label: "Frameworks & Libraries", items: ["React", "Next.js", "React Native", "Angular", "Express", "Node.js", "TailwindCSS", "REST APIs"] },
  { label: "Machine Learning", items: ["LangChain", "LlamaIndex", "FAISS", "Sentence Transformers", "Vector Databases", "RAG", "NLP"] },
];

/* ---------- PAGE ---------- */

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <IntroGate>
      {/* MASTHEAD — a full-bleed strip spanning the entire viewport width,
          separate from the max-w-5xl wide zone below it */}
      <Reveal>
        <div className="border-b border-[var(--border)] bg-[var(--panel)]/50">
          <p className="mx-auto max-w-5xl px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--civic)]">
            Boston · Data Science · Machine Learning · Biotech · Global Health · Computational Medicine
          </p>
        </div>
      </Reveal>

      {/* WIDE ZONE — hero and metrics break out of the reading column so the
          site doesn't read as one uniform centered strip top to bottom */}
      <div className="mx-auto max-w-5xl px-6 pt-12">
        {/* HERO */}
        <Reveal>
        <header className="relative flex flex-col gap-10 lg:grid lg:grid-cols-[1fr_420px] lg:items-start lg:gap-10">
          <div className="max-w-2xl space-y-6">
          <h1 className="font-display flex items-center gap-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Ala&rsquo;a Tamam
            <Qamar className="h-5 w-5 text-[var(--motif)] sm:h-6 sm:w-6" />
          </h1>

          <p className="text-lg leading-relaxed text-[var(--muted)]">
            I am a data scientist and engineer interested in places where computation meets people, institutions and biology.
            My work has taken me from building data systems across 140+ countries at the United Nations to reconstructing nonprofit
            data infrastructure and using machine learning to study human health. I am drawn to problems that don&apos;t fit neatly
            into one discipline -- where truly good engineering requires an understanding of the world that data and systems exist in.
            Increasingly, that has pulled me towards computational medicine, global health and building technology that helps us understand complex human problems a little better.
          </p>

          <p className="text-sm leading-relaxed text-[var(--muted-dim)]">
            The hibiscus you opened to get here is karkade &mdash; Sudan&rsquo;s
            national drink, and a small thread of home running through this site.
          </p>

          <p className="font-mono text-sm text-[var(--muted-dim)]">
            Currently Sr. Manager of Data Science &amp; Analytics at United Way
            of Massachusetts Bay.
          </p>

          <nav className="flex flex-wrap gap-2 pt-2">
            <a
              href="#experience"
              className="rounded-lg bg-[var(--text)] px-4 py-2 font-mono text-xs uppercase tracking-wide text-[var(--bg)] transition hover:opacity-90"
            >
              Experience
            </a>
            {[
              ["#projects", "Projects"],
              ["#sidequests", "Side quests"],
              ["#coursework", "Coursework"],
              ["#skills", "Skills"],
              ["#resume", "Resume"],
              ["mailto:tamamalaa22@gmail.com", "Email"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="rounded-lg border border-[var(--border)] px-4 py-2 font-mono text-xs uppercase tracking-wide text-[var(--muted)] transition hover:border-[var(--civic)] hover:text-[var(--text)]"
              >
                {label}
              </a>
            ))}
          </nav>
          </div>

          <div className="relative mx-auto w-72 shrink-0 pt-10 sm:w-80 lg:mx-0 lg:w-full lg:pt-16">
            {/* HERITAGE WATERMARK — large, behind the photos, rising above
                their top edge so it reads as a backdrop rather than clutter */}
            <span
              className="heritage-watermark font-arabic absolute -top-6 right-0 z-0 text-[7rem] opacity-[0.14] sm:text-[8rem] lg:-top-10 lg:text-[9rem]"
              aria-hidden="true"
            >
              آلاء
            </span>

            {/* SECOND PHOTO — sits behind, peeking out past the first photo's
                bottom-right corner */}
            <div className="absolute bottom-0 right-0 z-10 w-[62%] translate-x-[16%] translate-y-[20%] lg:translate-x-[50%] lg:translate-y-[45%]">
              <div
                aria-hidden="true"
                className="absolute -bottom-2 -right-2 h-full w-full rounded-2xl border-2 border-[var(--academic)]"
                style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 18px 100%, 0 calc(100% - 18px))" }}
              />
              <div
                className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--panel)] shadow-[0_20px_50px_-20px_rgba(107,42,99,0.45)]"
                style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 18px 100%, 0 calc(100% - 18px))" }}
              >
                <Image
                  src="/alaa-podium.jpg"
                  alt="Ala'a Tamam speaking on a panel for the White Nile Youth Association"
                  width={441}
                  height={700}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>

            {/* FIRST PHOTO — primary, overlaps the second at its bottom-right */}
            <div className="relative z-20 w-[78%]">
              <div
                aria-hidden="true"
                className="absolute -right-3 -top-3 h-full w-full rounded-2xl border-2 border-[var(--civic)]"
                style={{ clipPath: "polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 0 100%)" }}
              />
              <div
                className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--panel)] shadow-[0_24px_60px_-24px_rgba(195,28,77,0.4)]"
                style={{ clipPath: "polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 0 100%)" }}
              >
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
        </header>
        </Reveal>

        {/* METRICS RAIL — steeping-tea vessels that fill and count up as they
            scroll into view, tying the data story to the karkade motif */}
        <Reveal delay={80}>
          <div className="mt-16">
            <Metrics items={metrics} />
          </div>
        </Reveal>
      </div>

      {/* READING ZONE — the detail sections stay in a narrower column so
          the long-form text underneath the wide hero stays easy to read */}
      <div className="mx-auto max-w-3xl px-6 pt-20 pb-16">
      <ScrollSpine sections={spineSections}>
        {/* EXPERIENCE */}
        <section id="experience" className="mt-20">
          <SectionHeader label="Where I've worked" />
          <div className="mt-6 space-y-4">
            <ExperienceList items={entries.filter((e) => e.category === "experience")} />
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="mt-20">
          <SectionHeader label="Projects" />
          <div className="mt-6 space-y-4">
            <EntryList items={entries.filter((e) => e.category === "project")} />
          </div>
        </section>

        {/* SIDE QUESTS */}
        <section id="sidequests" className="mt-20">
          <SectionHeader label="Passions & side quests" />
          <div className="mt-6 space-y-4">
            <EntryList items={entries.filter((e) => e.category === "sidequest")} />
          </div>
        </section>

        {/* COURSEWORK */}
        <section id="coursework" className="mt-20">
          <SectionHeader label="Selected coursework" />

          <Reveal className="panel mt-6 p-5">
            <p className="text-sm leading-relaxed text-[var(--muted)]">
              I graduated summa cum laude with a 3.86 GPA and made Dean&rsquo;s
              List every semester, and I&rsquo;m a member of Northeastern
              University Honors. As a data science major with a concentration
              in AI &amp; ML Engineering, I chose the programmatic pathway to
              build a strong foundation as a developer first &mdash; it&rsquo;s
              what gives me the confidence to work end-to-end as a data
              scientist now.
            </p>

            <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 font-mono text-xs text-[var(--muted)] sm:grid-cols-2">
              {[
                "Machine Learning & Data Mining I",
                "Algorithms & Data Structures",
                "Database Design",
                "Object-Oriented Design",
                "Fundamentals of Computer Science I & II",
                "Fundamentals of Data Science",
                "Discrete Structures",
                "Advanced Programming with Data",
                "Advanced Statistics",
                "Biostatistics",
                "Global Health",
                "Calculus Series",
                "Artificial Intelligence 4 Impact",
              ].map((c) => (
                <li key={c} className="flex items-center gap-2">
                  <Qamar className="h-2.5 w-2.5 shrink-0 text-[var(--motif)]" />
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* SKILLS */}
        <section id="skills" className="mt-20">
          <SectionHeader label="Technical skills" />

          <Reveal className="panel mt-6 p-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {skills.map((group) => (
                <div key={group.label}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--muted-dim)]">
                    {group.label}
                  </p>
                  <TagRow tags={group.items} />
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* RESUME */}
        <section id="resume" className="mt-20">
          <SectionHeader label="Resume" />

          <Reveal className="panel mt-6 p-5">
            <p className="text-sm text-[var(--muted)]">
              For a detailed view of my experience and technical background:
            </p>

            <div className="mt-4">
              <a
                href="/Alaa_Tamam_Resume.docx"
                target="_blank"
                rel="noreferrer"
                className="inline-block rounded-lg border border-[var(--border)] px-4 py-2 font-mono text-xs uppercase tracking-wide text-[var(--text)] transition hover:border-[var(--civic)]"
              >
                View resume
              </a>
            </div>
          </Reveal>
        </section>
      </ScrollSpine>

        {/* FOOTER */}
        <footer className="mt-24 border-t border-[var(--border)] pt-8 text-sm text-[var(--muted)]">
          <div className="mb-8 flex justify-center">
            <ClosingBloom />
          </div>

          <div className="flex flex-wrap gap-4 font-mono text-xs uppercase tracking-wide">
            <a href="https://github.com/alaatamam" className="hover:text-[var(--civic)]">
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/ala-a-tamam"
              className="hover:text-[var(--civic)]"
            >
              LinkedIn
            </a>
            <a
              href="mailto:tamamalaa22@gmail.com"
              className="hover:text-[var(--civic)]"
            >
              tamamalaa22@gmail.com
            </a>
          </div>

          <p className="mt-4 font-mono text-xs text-[var(--muted-dim)]">
            made with &lt;3 by Ala&rsquo;a
          </p>
        </footer>
      </div>
      </IntroGate>
    </main>
  );
}

function EntryList({ items }: { items: Entry[] }) {
  return (
    <>
      {items.map((e) => (
        <Reveal key={e.id} className={`panel sector-${e.sector} p-5`}>
          <MiniBloom
            className="mini-bloom pointer-events-none absolute bottom-4 left-4 h-5 w-5"
            style={{ color: `var(--${e.sector})` }}
          />
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-medium text-[var(--text)]">{e.title}</h3>
                {e.current && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--civic)]/40 bg-[var(--civic-dim)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-[var(--civic)]">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--civic)]" />
                    Current
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-sm text-[var(--muted)]">{e.org}</p>
            </div>
            <div className="flex flex-col items-end gap-1.5">
              {!e.roles && e.time && (
                <span className="font-mono text-xs text-[var(--muted-dim)]">{e.time}</span>
              )}
              <SectorTag sector={e.sector} />
            </div>
          </div>

          {e.roles && (
            <ul className="mt-3 space-y-1">
              {e.roles.map((r) => (
                <li
                  key={r.title}
                  className="flex flex-wrap items-baseline justify-between gap-x-3 border-l-2 border-[var(--border)] pl-3 text-xs"
                >
                  <span className="text-[var(--muted)]">{r.title}</span>
                  <span className="font-mono text-[var(--muted-dim)]">{r.time}</span>
                </li>
              ))}
            </ul>
          )}

          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{e.desc}</p>

          {e.bullets && (
            <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-[var(--muted)]">
              {e.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}

          {e.links && (
            <div className="mt-3 flex flex-wrap gap-3 text-sm">
              {e.links.map((l) => (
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

          <TagRow tags={e.tech} />
        </Reveal>
      ))}
    </>
  );
}
