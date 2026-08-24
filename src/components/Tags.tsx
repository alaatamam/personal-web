import { sectorLabel, type Sector } from "@/lib/entries";

export function TagRow({ tags }: { tags: string[] }) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {tags.map((t) => (
        <span
          key={t}
          className="rounded-full border border-[var(--border)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-[var(--muted)]"
        >
          {t}
        </span>
      ))}
    </div>
  );
}

export function SectorTag({ sector }: { sector: Sector }) {
  return (
    <span
      className={`rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide tag-${sector}`}
    >
      {sectorLabel[sector]}
    </span>
  );
}
