import type { Sector } from "@/lib/entries";

export type LabStatus = "active" | "paused" | "shipped";

export const labStatusLabel: Record<LabStatus, string> = {
  active: "Active",
  paused: "Paused",
  shipped: "Shipped",
};

export type LabUpdate = { date: string; note: string };

export type LabProject = {
  id: string;
  title: string;
  status: LabStatus;
  sector: Sector;
  oneLiner: string;
  description: string;
  tech: string[];
  updates: LabUpdate[];
  links?: { label: string; href: string }[];
};

// Sample placeholder content — swap in real projects and log entries
// whenever. This is a plain array, no build step or CMS required.
export const labProjects: LabProject[] = [
  {
    id: "sample-project-one",
    title: "[Project title goes here]",
    status: "active",
    sector: "civic",
    oneLiner: "One sentence on what this actually is, written in your own voice.",
    description:
      "Placeholder description — swap this out with the real problem you're working on, what you're building or investigating, and why it's interesting to you. This is meant to read like a lab notebook entry, not a résumé bullet.",
    tech: ["Tech", "Stack", "Goes", "Here"],
    updates: [
      {
        date: "2026-09-10",
        note: "Sample log entry — replace with a real dated update once you're ready to start posting.",
      },
      {
        date: "2026-09-03",
        note: "Another sample entry, to show how the log stacks once there's more than one update.",
      },
    ],
  },
  {
    id: "sample-project-two",
    title: "[Another project, paused for now]",
    status: "paused",
    sector: "academic",
    oneLiner: "A second placeholder so you can see how multiple cards sit side by side.",
    description:
      "This one has no log entries yet — that state renders fine too, the log toggle just won't appear until there's something to show.",
    tech: ["Placeholder"],
    updates: [],
  },
];
