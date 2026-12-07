export type Sector = "civic" | "academic" | "private";

export const sectorLabel: Record<Sector, string> = {
  civic: "Public & Civic",
  academic: "Academic & Research",
  private: "Private Sector",
};

export type Category = "experience" | "project" | "sidequest";

export const categoryLabel: Record<Category, string> = {
  experience: "Where I've worked",
  project: "Projects",
  sidequest: "Passions & side quests",
};

export type Role = { title: string; time: string };

export type Entry = {
  id: string;
  category: Category;
  sector: Sector;
  title: string;
  org: string;
  time?: string;
  current?: boolean;
  roles?: Role[];
  desc: string;
  bullets?: string[];
  tech: string[];
  links?: { label: string; href: string }[];
  /** tucked under "Civic-minded past projects" instead of the main project grid */
  pastCivic?: boolean;
  /** the one number or fact a showcase card leads with */
  highlight?: { value: string; label: string };
};

export const entries: Entry[] = [
  {
    id: "uwmb",
    category: "experience",
    sector: "civic",
    title: "Sr. Manager of Data Science & Analytics",
    org: "United Way of Massachusetts Bay",
    current: true,
    roles: [
      { title: "Sr. Manager of Data Science & Analytics", time: "Jun 2026 – Present" },
      { title: "Data Science Co-op", time: "Jul 2025 – Jun 2026" },
    ],
    desc: "I lead data science and analytics for the organization now — a function I first joined as a co-op, rebuilding donor and program data infrastructure from the ground up.",
    bullets: [
      "Developed an end-to-end analytics pipeline in Python to clean, transform, and analyze developmental screening data (ASQ-3 and ASQ:SE), integrating data from multiple Excel sources into standardized reporting datasets.",
      "Engineered NLP pipelines using Python and scikit-learn to analyze qualitative responses from community initiatives, applying TF-IDF vectorization, text preprocessing, clustering, and topic extraction to surface emerging program priorities.",
      "Designed and implemented end-to-end data quality pipelines for Andar CRM donor and program data, writing complex SQL queries to deduplicate 32,000+ donor records and standardize 15 data fields, improving data accuracy by over 40%.",
      "Refactored and optimized a legacy donation platform (Java, JavaScript, Node.js), fixing 30+ critical production bugs and reducing system downtime by 10 hours per month.",
      "Built and deployed an automated email validation and remediation pipeline for a high-volume \"bounced email\" inbox, parsing SMTP error codes and classifying 10,000+ failed contacts to restore outreach.",
    ],
    tech: ["Python", "SQL", "scikit-learn", "NLP", "Java", "JavaScript", "Node.js", "Team Leadership"],
  },
  {
    id: "undco",
    category: "experience",
    sector: "civic",
    title: "AI & ML Engineering Intern",
    org: "United Nations Development Coordination Office",
    time: "Oct 2025 – May 2026",
    desc: "I'm part of the Digital Solutions Laboratory, building machine learning and ETL infrastructure that powers SDG-aligned indicators and dashboards across 140 UN member countries.",
    bullets: [
      "Designed and implemented a KNN-based machine learning model to predict the likelihood of cooperation framework agreement adoption across UN member states, using country-level socioeconomic indicators and SDG progress metrics.",
      "Engineered Power Query-based ETL pipelines to clean, merge, and normalize data across 140 UN member countries, reducing data preparation time by 25% and enabling real-time Power BI dashboards for development monitoring.",
      "Engineered an LLM-powered data visualization system using OpenAI APIs, Streamlit, and Plotly that transforms user prompts into structured analytical workflows, generating maps, charts, and country-level insights from UN operational datasets.",
    ],
    tech: ["Python", "SQL", "Power Query", "Power BI", "OpenAI API", "Streamlit", "Machine Learning"],
  },
  {
    id: "chai",
    category: "experience",
    sector: "academic",
    title: "Research Intern",
    org: "Center for Human-Compatible AI (UC Berkeley)",
    time: "Jun – Sep 2025",
    desc: "I researched AI safety and accountability in high-risk deployments, pairing comparative case studies with independent technical study of graph-based methods.",
    bullets: [
      "Authored and presented an AI safety and ethics research paper examining high-risk model deployment in the Global South, using comparative case studies from three countries to analyze accountability in large-scale socio-technical systems.",
      "Conducted independent technical study of node-search algorithms and graph-based methods, engaging with primary research literature to develop a formal understanding of algorithmic behavior in complex systems.",
    ],
    tech: ["Research", "Technical Writing", "Graph Methods", "AI Safety"],
  },
  {
    id: "biotech",
    category: "experience",
    sector: "academic",
    title: "Data Scientist & Biostatistician",
    org: "Northeastern University",
    time: "May 2023 – Jan 2025",
    desc: "I built NLP pipelines and structured datasets linking cardiovascular therapies to biotech products, supporting comparative analysis of treatment efficacy and R&D pipelines.",
    bullets: [
      "Developed a Python-based NLP pipeline to extract mechanistic insights and therapeutic targets from over 80 cardiovascular studies, surfacing 7 therapeutic targets and treatment efficacy signals for biomedical research applications.",
      "Curated and integrated structured datasets of cardiovascular therapies and biotech products, linking NLP-derived signals to compound- and product-level metadata to enable comparative analysis of therapeutic strategies and R&D pipelines.",
      "Helped build and maintain a dataset cataloguing 2,000+ biotech products across 400+ startups.",
    ],
    tech: ["Python", "NLP", "Statistical Analysis", "Data Curation"],
  },
  {
    id: "servicenow",
    category: "experience",
    sector: "private",
    title: "Data Science and Engineering Co-op",
    org: "ServiceNow",
    time: "Jul – Dec 2024",
    desc: "I automated reporting workflows for the ad operations team and built a Python pipeline against the YouTube API to surface performance insights for ServiceNow's brand marketing team.",
    bullets: [
      "Developed and implemented Excel VBA macros to automate repetitive data analysis and reporting workflows for the advertisement operations team, standardizing outputs and saving an average of 40% of time per employee per week.",
      "Engineered and deployed a Python-based data pipeline using the YouTube API to extract and analyze performance metrics across 500+ videos, enhancing digital insight capabilities for ServiceNow's brand marketing team.",
    ],
    tech: ["Python", "Excel VBA", "YouTube API"],
  },
  {
    id: "warren",
    category: "experience",
    sector: "civic",
    title: "Data Analytics Intern",
    org: "Office of U.S. Senator Elizabeth Warren",
    time: "May – Aug 2024",
    desc: "I built relational databases and developed visualizations of constituent opinions and issue trends, giving the office a clearer read on what people were actually raising and how it was shifting over time.",
    tech: ["SQL", "Relational Databases", "Data Visualization"],
  },
  {
    id: "ta",
    category: "experience",
    sector: "academic",
    title: "Undergraduate Teaching Assistant — Discrete Structures (CS1800)",
    org: "Khoury College of Computer Science, Northeastern University",
    time: "Dec 2022 – Aug 2023",
    desc: "I supported instruction, graded coursework, and helped students work through discrete math and algorithmic thinking when it wasn't clicking yet.",
    tech: ["Python", "Discrete Math", "Statistics", "Algorithms"],
  },
  {
    id: "walgreens",
    category: "experience",
    sector: "private",
    title: "Licensed Specialty Pharmacy Technician",
    org: "Walgreens",
    time: "Nov 2020 – Jan 2023",
    desc: "I managed medication inventory and lifecycle process for a high-volume specialty pharmacy — the kind of high-stakes, detail-first work that shaped how carefully I handle data now.",
    bullets: [
      "Applied pharmacological knowledge to manage medication inventory and lifecycle process, including controlled storage, expiration tracking, regulatory disposal of expired products, and assistance with patient medication management.",
    ],
    tech: ["Pharmacology", "Inventory Management", "Regulatory Compliance"],
  },
  {
    id: "wasl",
    category: "project",
    sector: "civic",
    title: "Wasl Health",
    org: "Co-founder & lead engineer · Physician consultation platform · Patent pending",
    time: "Aug 2026 – Present",
    current: true,
    desc: "I co-founded and lead engineering on a patent-pending platform that connects clinicians in medical deserts and conflict zones with verified volunteer specialists abroad, so a doctor facing a difficult case can share the key clinical details, lab results and images and get a second opinion from someone who has seen it before.",
    bullets: [
      "Built the platform connecting clinicians in Sudan, Gaza and Ukraine with verified volunteer specialists for consultations on difficult cases.",
      "Designed an automated case-matching algorithm that weighs specialty, shared language, workload and urgency, falls back to related expertise, and reassigns automatically when a specialist declines or doesn't respond in time, so no case waits.",
      "Engineered bandwidth-adaptive consultations (video, voice and secure messaging) for unreliable connections.",
      "Layered in safety for at-risk users: relayed end-to-end encrypted calls, location-metadata stripping, pseudonymous identities and credential verification.",
    ],
    tech: ["Full-stack", "Matching Algorithms", "End-to-End Encryption", "Real-time Video & Voice", "Security"],
    highlight: { value: "3", label: "conflict zones it's built for: Sudan, Gaza and Ukraine" },
  },
  {
    id: "endometriosis",
    category: "project",
    sector: "academic",
    title: "Endometriosis Diagnostic Pathways & Disparities",
    org: "Independent research · NIH All of Us Research Program",
    time: "Nov 2026 – Present",
    current: true,
    desc: "Endometriosis often takes years to diagnose. I'm using longitudinal EHR and participant survey data to understand why — which clinical, demographic and socioeconomic factors drive the delay, and who it falls on hardest.",
    bullets: [
      "Investigating clinical, demographic and socioeconomic drivers of delayed diagnosis using longitudinal EHR and survey data from the NIH All of Us Researcher Workbench (OMOP).",
      "Reconstructing patient diagnostic trajectories to quantify the interval between first documented symptoms and recorded diagnosis, identifying early clinical indicators and missed opportunities for earlier intervention.",
      "Applying statistical modeling, machine learning and interpretable AI to identify predictors of prolonged diagnostic intervals and quantify disparities across demographic and socioeconomic groups.",
    ],
    tech: ["Python", "R", "SQL", "OMOP", "Statistical Modeling", "Interpretable ML", "Biostatistics"],
    highlight: { value: "NIH All of Us", label: "longitudinal EHR + survey data" },
  },
  {
    id: "cardio-nlp",
    category: "project",
    sector: "academic",
    title: "Cardiovascular Therapeutics NLP",
    org: "Data scientist & biostatistician · Northeastern University",
    time: "May 2023 – Jan 2025",
    desc: "I built an NLP pipeline that reads published cardiovascular research and pulls out mechanistic insights and therapeutic targets, then linked those signals to real compounds and biotech products to compare treatment strategies and R&D pipelines.",
    bullets: [
      "Developed a Python NLP pipeline to extract mechanistic insights and therapeutic targets from 80+ published cardiovascular studies, surfacing 7 therapeutic targets and treatment efficacy signals.",
      "Curated and integrated structured datasets of cardiovascular therapies and biotech products, linking NLP-derived signals to compound- and product-level metadata for comparative analysis.",
    ],
    tech: ["Python", "NLP", "Biomedical Literature", "Data Curation"],
    highlight: { value: "7", label: "therapeutic targets surfaced from 80+ studies" },
  },
  {
    id: "code4community",
    category: "project",
    pastCivic: true,
    sector: "civic",
    title: "Code4Community",
    org: "Full-stack developer, Boston-based nonprofits",
    desc: "I'm a full-stack developer building and deploying production web applications for Boston-based nonprofits, with end-to-end ownership across frontend, backend, and database architecture. Between the four apps I've shipped here, they collectively serve over 60,000 live users.",
    bullets: [
      "Built and deployed four full-stack applications using React, TypeScript, Node.js, and PostgreSQL, taking features from initial design through production.",
      "Developer on Project Constellation for The Star Won't Go Out (founded by John Green), supporting families affected by childhood cancer.",
      "Developer on Securing Safe Food for the City of Boston, streamlining access to safe, nutritious food and connecting providers with vulnerable communities.",
      "Currently building the platform for 826 Boston, supporting youth writing and literacy programs.",
    ],
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    highlight: { value: "60,000+", label: "live users across four shipped apps" },
    links: [
      { label: "The Star Won't Go Out", href: "https://www.tswgo.org/" },
      { label: "Securing Safe Food", href: "https://www.securingsafefood.org" },
      { label: "826 Boston", href: "https://826boston.org" },
    ],
  },
  {
    id: "civicconnect",
    category: "project",
    pastCivic: true,
    sector: "civic",
    title: "CivicConnect",
    org: "Full-stack developer & communications liaison",
    desc: "I worked as a full-stack developer and communications liaison on a GPT-powered “digital intern” that helps congressional offices intake constituent service requests, collect opinions, and generate analytics from daily correspondence — work that has to be accurate and politically neutral by design.",
    bullets: [
      "Implemented the chatbot using Python, Java, and Node.js to support intake workflows, approved talking points, and reporting outputs.",
      "Led technical and policy-facing presentations to congressional offices, including Congressman Moulton's, contributing to adoption by the Chief Administrative Office of the House of Representatives.",
    ],
    tech: ["Python", "Java", "Node.js", "NLP", "APIs"],
    highlight: { value: "U.S. House", label: "adopted by the Chief Administrative Office" },
    links: [
      { label: "Burnes Center feature", href: "https://burnes.northeastern.edu/projects/civic-connect-congressional-chatbot/" },
      { label: "POPVOX article", href: "https://www.popvox.org/blog/civicconnect" },
    ],
  },
  {
    id: "bigsister",
    category: "project",
    pastCivic: true,
    sector: "civic",
    title: "Big Sister App",
    org: "Co-founder & full-stack developer",
    desc: "I co-founded and led full-stack development of a campus safety platform built around real-time alerts, geospatial risk visualization, and secure data storage — the kind of app where a bug isn't just an inconvenience, it's a safety issue.",
    bullets: [
      "Architected the web application using Python, Java, and SQL, with a focus on secure workflows and data integrity.",
      "Built backend pipelines and application logic powering interactive heat maps, incident reporting, and resource matching to enable data-driven safety insights.",
    ],
    tech: ["Python", "Java", "SQL", "Geospatial", "Full-stack"],
    highlight: { value: "Co-founder", label: "real-time campus safety platform" },
    links: [
      {
        label: "Khoury article",
        href: "https://www.khoury.northeastern.edu/channeling-experience-and-identity-first-year-khoury-students-build-anti-harassment-app/",
      },
    ],
  },
  {
    id: "wnya",
    category: "sidequest",
    sector: "civic",
    title: "Director of Fundraising & Technology",
    org: "White Nile Youth Association",
    desc: "I built and maintain the organization's website from the ground up, manage the backend database and digital infrastructure, and lead technical strategy for fundraising initiatives. I also organized and ran two charity galas for Sudan, raising over $5,000 total — first for HRRDS, then for El-Fashir Relief through Sadagat USA.",
    tech: ["Web Development", "Database Management", "Fundraising Tech", "Event Ops", "Community Leadership"],
    links: [{ label: "wnya.org", href: "https://www.wnya.org" }],
  },
];
