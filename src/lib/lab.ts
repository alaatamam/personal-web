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
  /** small label shown beside the title, e.g. "Patent pending" */
  note?: string;
  description: string;
  tech: string[];
  updates: LabUpdate[];
  links?: { label: string; href: string }[];
};

// Add dated entries to `updates` as the work moves; the log toggle
// appears on a card once it has at least one entry.
export const labProjects: LabProject[] = [
  {
    id: "wasl-health",
    title: "Wasl Health",
    status: "active",
    sector: "civic",
    note: "Patent pending",
    oneLiner:
      "Connecting clinicians in medical deserts and conflict zones with volunteer specialists abroad, for the cases they shouldn't have to face alone.",
    description:
      "A patent-pending physician consultation platform I co-founded and lead engineering on. A clinician in Sudan, Gaza or Ukraine can share the key details of a difficult case, including labs and images, and get matched to a verified specialist by specialty, shared language, workload and urgency. If a specialist declines or goes quiet, the case is reassigned automatically so nothing waits. Consultations adapt to the bandwidth available (video, voice or secure messaging), and the safety layer is built for people at risk: relayed end-to-end encrypted calls, stripped location metadata, pseudonymous identities and credential verification.",
    tech: ["Full-stack", "Matching Algorithms", "End-to-End Encryption", "Real-time Video & Voice", "Security"],
    updates: [],
  },
  {
    id: "endometriosis",
    title: "Endometriosis Diagnostic Pathways & Disparities",
    status: "active",
    sector: "academic",
    oneLiner: "Why does endometriosis take so long to diagnose, and who waits the longest?",
    description:
      "Independent research using longitudinal EHR and participant survey data from the NIH All of Us Research Program, through the Researcher Workbench (OMOP). I'm reconstructing patients' diagnostic trajectories to measure the gap between first documented symptoms and a recorded diagnosis, looking for early clinical signals and missed chances to intervene sooner. From there, statistical modeling, machine learning and interpretable AI to find what predicts a prolonged diagnostic interval, and how that differs across demographic and socioeconomic groups.",
    tech: ["Python", "R", "SQL", "OMOP", "Statistical Modeling", "Interpretable ML", "Biostatistics"],
    updates: [],
  },
];
