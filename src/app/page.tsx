import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { Qamar } from "@/components/Motifs";
import { entries } from "@/lib/entries";
import IntroGate from "@/components/IntroGate";
import Hero from "@/components/Hero";
import FloatingNav from "@/components/FloatingNav";
import Metrics, { type Metric } from "@/components/Metrics";
import ThreadSpine from "@/components/ThreadSpine";
import ExperienceExplorer from "@/components/ExperienceExplorer";
import ProjectShowcase from "@/components/ProjectShowcase";
import SudanBand from "@/components/SudanBand";
import SkillsMap, { type SkillGroup } from "@/components/SkillsMap";
import CopyEmail from "@/components/CopyEmail";
import ClosingNile from "@/components/ClosingNile";

/* ---------- DATA ---------- */

// the Sudan relief total lives in its own band further down the page
const metrics: Metric[] = [
  { label: "Countries reached", target: 140, context: "SDG dashboards, UNDCO", fill: 70, dots: true },
  { label: "Records deduplicated", target: 32000, suffix: "+", context: "United Way of Mass Bay", fill: 85 },
  { label: "Live users served", target: 60000, suffix: "+", context: "Code4Community apps", fill: 95 },
  { label: "Biotech products catalogued", target: 2000, suffix: "+", context: "across 400+ startups", fill: 60 },
];

const spineSections = ["work", "projects", "beyond", "toolbox", "contact"];

const skills: SkillGroup[] = [
  { label: "Languages", items: ["Python", "Java", "JavaScript", "TypeScript", "R", "Bash", "Perl", "C++", "SQL", "PowerQuery"] },
  { label: "Tools & Platforms", items: ["Git", "Docker", "AWS", "Databricks", "Azure", "Matlab", "Power BI", "Tableau"] },
  { label: "Frameworks & Libraries", items: ["React", "Next.js", "React Native", "Angular", "Express", "Node.js", "TailwindCSS", "REST APIs"] },
  { label: "Machine Learning", items: ["LangChain", "LlamaIndex", "FAISS", "Sentence Transformers", "Vector Databases", "RAG", "NLP"] },
];

const coursework = [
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
];

const experience = entries.filter((e) => e.category === "experience");
const projects = entries.filter((e) => e.category === "project" && !e.pastCivic);
const pastCivicProjects = entries.filter((e) => e.category === "project" && e.pastCivic);
const wnya = entries.find((e) => e.id === "wnya")!;

/* ---------- PAGE ---------- */

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <IntroGate>
        <FloatingNav />
        <Hero />

        {/* METRICS — floats over the riverbank edge of the hero */}
        <div className="relative z-10 mx-auto -mt-10 max-w-6xl px-6 sm:-mt-14">
          <Reveal>
            <Metrics items={metrics} />
          </Reveal>
        </div>

        <ThreadSpine sections={spineSections}>
          {/* EXPERIENCE */}
          <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-6 pt-28">
            <SectionHeader
              index="01"
              kicker="Experience"
              title="Where I've worked"
              intro="From the United Nations to a specialty pharmacy counter. Pick a role to see what I built there, or filter by the kind of place it was."
            />
            <div className="mt-10">
              <ExperienceExplorer items={experience} />
            </div>
          </section>

          {/* PROJECTS */}
          <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-6 pb-32 pt-32">
            <SectionHeader
              index="02"
              kicker="Projects"
              title="Things I've built"
              intro="Health technology and research, built for the people and patients who depend on it working."
            />
            <div className="mt-10">
              <ProjectShowcase items={projects} pastItems={pastCivicProjects} />
            </div>
          </section>

          <SudanBand entry={wnya} />

          {/* TOOLBOX */}
          <section id="toolbox" className="mx-auto max-w-6xl scroll-mt-24 px-6 pt-32">
            <SectionHeader
              index="04"
              kicker="Toolbox"
              title="What I work with"
              intro="The skills below are tied to the work above. Click one to see where it has been put to use."
            />
            <div className="mt-10">
              <SkillsMap groups={skills} entries={entries} />
            </div>

            <Reveal className="mt-20 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
              <div className="rounded-3xl bg-[var(--civic)] p-7 text-white">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/70">Northeastern University</p>
                <p className="font-display mt-4 text-6xl font-semibold tracking-tight">3.86</p>
                <p className="mt-1 text-sm text-white/80">GPA &middot; summa cum laude &middot; Dean&rsquo;s List every semester</p>
                <p className="mt-6 text-sm leading-relaxed text-white/85">
                  I&rsquo;m a member of Northeastern University Honors. As a data science major with a concentration
                  in AI &amp; ML Engineering, I chose the programmatic pathway to build a strong foundation as a
                  developer first &mdash; it&rsquo;s what gives me the confidence to work end-to-end as a data
                  scientist now.
                </p>
              </div>
              <div className="rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--muted-dim)]">Selected coursework</p>
                <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm text-[var(--muted)] sm:grid-cols-2">
                  {coursework.map((c) => (
                    <li key={c} className="flex items-center gap-2.5">
                      <Qamar className="h-3 w-3 shrink-0 text-[var(--motif)]" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </section>

          {/* CONTACT */}
          <section id="contact" className="night relative mt-32 overflow-hidden">
            <svg
              className="pointer-events-none absolute inset-x-0 top-0 h-12 w-full rotate-180 sm:h-16"
              viewBox="0 0 1440 80"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M0 80 L0 40 C 300 0, 600 72, 940 36 S 1320 10, 1440 44 L1440 80 Z" fill="var(--bg)" />
            </svg>

            <div className="mx-auto grid max-w-6xl items-end gap-12 px-6 pb-16 pt-32 lg:grid-cols-[1fr_auto]">
              <div>
                <SectionHeader index="05" kicker="Say hello" title="Let's build something." />
                <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--muted)]">
                  The fastest way to reach me is email. You can also find me on LinkedIn and GitHub, or see what
                  I&rsquo;m building right now in the Lab.
                </p>
                <div className="mt-8">
                  <CopyEmail />
                </div>
                <div className="mt-8 flex flex-wrap gap-2">
                  {[
                    { href: "https://www.linkedin.com/in/ala-a-tamam", label: "LinkedIn" },
                    { href: "https://github.com/alaatamam", label: "GitHub" },
                    { href: "/Alaa_Tamam_Resume.docx", label: "Resume" },
                  ].map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target={l.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="rounded-full border border-[var(--border)] px-4 py-2 font-mono text-xs uppercase tracking-wide text-[var(--muted)] transition hover:border-[var(--text)] hover:text-[var(--text)]"
                    >
                      {l.label}
                    </a>
                  ))}
                  <Link
                    href="/lab"
                    className="rounded-full border border-[var(--intro-blue-nile)]/60 px-4 py-2 font-mono text-xs uppercase tracking-wide text-[var(--intro-blue-nile)] transition hover:bg-[var(--intro-blue-nile)] hover:text-white"
                  >
                    Ala&rsquo;a&rsquo;s Lab
                  </Link>
                </div>
              </div>
              <div className="w-28 sm:w-36">
                <ClosingNile />
              </div>
            </div>

            <footer className="mx-auto max-w-6xl border-t border-[var(--border)] px-6 py-6 font-mono text-[11px] text-[var(--muted-dim)]">
              made with &lt;3 by Ala&rsquo;a
            </footer>
          </section>
        </ThreadSpine>
      </IntroGate>
    </main>
  );
}
