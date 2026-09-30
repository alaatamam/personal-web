import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { Qamar } from "@/components/Motifs";
import LabProjectCard from "@/components/LabProjectCard";
import { labProjects } from "@/lib/lab";

export const metadata: Metadata = {
  title: "Ala'a's Lab",
  description: "Projects Ala'a Tamam is currently building, with a running log of updates.",
};

export default function LabPage() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <div className="mx-auto max-w-3xl px-6 py-16">
        <Reveal>
          <Link
            href="/"
            className="font-mono text-xs uppercase tracking-wide text-[var(--muted-dim)] transition hover:text-[var(--civic)]"
          >
            ← Back home
          </Link>

          <h1 className="font-display mt-6 flex items-center gap-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Ala&rsquo;a&rsquo;s Lab
            <Qamar className="h-5 w-5 text-[var(--motif)] sm:h-6 sm:w-6" />
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--muted)]">
            Not everything here is finished, and it isn&rsquo;t written for a resume. This is
            where I keep what I&rsquo;m actively building right now, with a running log of
            updates as the work moves &mdash; kept as-is, unpolished, updated whenever I have
            something worth noting.
          </p>
        </Reveal>

        <div className="mt-14 space-y-10">
          {labProjects.map((p, i) => (
            <LabProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </main>
  );
}
