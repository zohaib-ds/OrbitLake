/**
 * Every word on the site lives in this file.
 * Change text here and the whole site updates — you don't need to touch the components.
 */

export const site = {
  name: "OrbitLake",
  url: "https://orbitlake.com",
  description:
    "OrbitLake designs, builds and supports data platforms on Microsoft Fabric, Databricks and Power BI — from your ERP to the dashboard your team opens every morning.",
  email: "contact@orbitlake.com",
  // Paste your real links here. Leave a link empty ("") to hide it.
  bookingUrl: "", // e.g. your Calendly link. Empty = "Book a call" scrolls to the contact form.
  linkedin: "https://www.linkedin.com/company/orbitlake",
  founderLinkedin: "https://www.linkedin.com/in/zohaib-ds/",
  credlyUrl: "", // your Credly / Microsoft Learn transcript link, so visitors can verify certifications
  githubUrl: "https://github.com/zohaib-ds",
  blogUrl: "https://substack.com/@zohaibzeeshanz", // SchemaForge / Substack
};

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Architecture", href: "#architecture" },
  { label: "Approach", href: "#approach" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

export type OrbitIcon = "layers" | "spark" | "cloud" | "chart" | "erp" | "crm" | "sheet" | "db" | "file" | "api";
export type OrbitRing = { kind: "platform" | "source"; nodes: { label: string; icon: OrbitIcon }[] };

export const hero = {
  // Other headline options (swap any of these in, two short lines work best):
  //  ["Every number.", "One truth."]
  //  ["Stop arguing about", "whose numbers are right."]
  //  ["Your data is everywhere.", "Your answers aren't."]
  //  ["One version of the truth.", "Finally."]
  lines: ["Your numbers don't agree.", "We fix that."],
  intro:
    "Sales has one number, Finance has another. We bring it all into one place on Fabric, Databricks and Power BI, so your whole team trusts the same numbers.",
  primaryCta: "Book a free call",
  secondaryCta: "See what we do",
  // The orbit animation. Inner ring: platforms we build on. Outer rings: the systems data comes from.
  // Labels were spaced so they never collide while orbiting; keep 4 per ring and short names if you edit them.
  orbit: [
    {
      kind: "platform",
      nodes: [
        { label: "Microsoft Fabric", icon: "layers" },
        { label: "Databricks", icon: "spark" },
        { label: "Azure", icon: "cloud" },
        { label: "Power BI", icon: "chart" },
      ],
    },
    {
      kind: "source",
      nodes: [
        { label: "SAP", icon: "erp" },
        { label: "Odoo", icon: "erp" },
        { label: "Dynamics 365", icon: "erp" },
        { label: "Salesforce", icon: "crm" },
      ],
    },
    {
      kind: "source",
      nodes: [
        { label: "Excel", icon: "sheet" },
        { label: "SQL Server", icon: "db" },
        { label: "CSV files", icon: "file" },
        { label: "REST APIs", icon: "api" },
      ],
    },
  ] as OrbitRing[],
};

export const certifications = [
  {
    code: "DP-600",
    title: "Fabric Analytics Engineer Associate",
    detail: "Semantic models, lakehouses and warehouses in Microsoft Fabric.",
    image: "/images/certs/dp-600.png",
  },
  {
    code: "DP-700",
    title: "Fabric Data Engineer Associate",
    detail: "Pipelines, Spark notebooks, streaming and orchestration in Fabric.",
    image: "/images/certs/dp-700.png",
  },
  {
    code: "DP-800",
    title: "SQL AI Developer Associate",
    detail: "AI-enabled database solutions across SQL platforms.",
    image: "/images/certs/dp-800.png",
  },
  {
    code: "PL-300",
    title: "Power BI Data Analyst Associate",
    detail: "Data models, DAX and reports in Power BI.",
    image: "/images/certs/pl-300.png",
  },
];

// Logo strip under the hero. Put each logo in /public/images/logos/ with the file name below,
// as a landscape, transparent PNG or SVG (the site checks for .svg first, then .png).
// Logos are shown in one dark grey, so colours don't matter. Until a file is added, the name shows as text.
export const trustedBy = {
  label: "Trusted by professionals at",
  logos: [
    { name: "MyCondy", file: "mycondy" },
    { name: "EcomCircles", file: "ecomcircles" },
    { name: "Inde Technology", file: "inde-technology" },
    { name: "Systems", file: "systems" },
    { name: "ABN AMRO", file: "abn-amro" },
    { name: "Primark", file: "primark" },
    { name: "Kimura", file: "kimura" },
  ],
};

export type Service = {
  title: string;
  summary: string;
  deliverables: string[];
  length: string;
  visual: "health" | "dashboard" | "automation" | "pilot" | "assessment" | "lakehouse" | "migration" | "erp" | "copilot" | "governance" | "support" | "roadmap" | "architecture" | "selection" | "delivery";
};

export type Track = {
  id: string;
  label: string;
  audience: string;
  services: Service[];
};

export const tracks: Track[] = [
  {
    id: "growing",
    label: "Growing businesses",
    audience:
      "You run on Excel, Tally, Odoo or QuickBooks and want clear numbers without hiring a data team.",
    services: [
      {
        title: "Data health check",
        summary:
          "A read-only review of your spreadsheets and systems. You learn what's broken, what's duplicated and what to fix first.",
        deliverables: ["Findings report", "Fix list ranked by impact", "30-minute walkthrough"],
        length: "About 1 week",
        visual: "health",
      },
      {
        title: "Power BI dashboards",
        summary:
          "Sales, stock, cash and receivables on one screen that refreshes itself, built on a clean data model rather than copied sheets.",
        deliverables: ["Data model", "One to three report pages", "Scheduled refresh", "Training session"],
        length: "2–3 weeks",
        visual: "dashboard",
      },
      {
        title: "Spreadsheet automation",
        summary:
          "Replace copy-paste reporting with Power Query flows that clean and combine your files in one click.",
        deliverables: ["Automated workbook or dataflow", "Step-by-step guide", "Handover call"],
        length: "1–2 weeks",
        visual: "automation",
      },
      {
        title: "Dashboard pilot",
        summary:
          "One dashboard, fixed scope, fixed price. If it doesn't earn its keep, you stop there and keep everything we built.",
        deliverables: ["One working dashboard", "Source documentation", "Recommendation for next steps"],
        length: "2 weeks",
        visual: "pilot",
      },
    ],
  },
  {
    id: "platforms",
    label: "Data teams",
    audience:
      "You're on Microsoft or Databricks and need a platform designed, rescued, moved or made ready for AI.",
    services: [
      {
        title: "Data platform assessment",
        summary:
          "We review your environment and give you a prioritised list of issues, architecture improvements and a realistic roadmap.",
        deliverables: ["Current-state architecture map", "Ranked issue list", "Target architecture", "Roadmap"],
        length: "1–3 weeks",
        visual: "assessment",
      },
      {
        title: "Lakehouse build on Fabric or Databricks",
        summary:
          "Bronze, silver and gold layers with metadata-driven ingestion, so adding a new source is configuration, not a new project.",
        deliverables: ["Medallion lakehouse", "Ingestion framework", "CI/CD with Git", "Run book"],
        length: "4–10 weeks",
        visual: "lakehouse",
      },
      {
        title: "Data migrations",
        summary:
          "SQL Server, Synapse and on-premises warehouses moved to Fabric or Databricks, reconciled row by row before anything is switched off.",
        deliverables: ["Migration plan", "Converted pipelines and models", "Reconciliation report", "Cut-over checklist"],
        length: "Scoped per estate",
        visual: "migration",
      },
      {
        title: "ERP to lakehouse",
        summary:
          "SAP and Odoo data extracted, conformed and modelled into finance, sales and inventory views your teams can trust.",
        deliverables: ["Extraction pipelines", "Conformed master data", "Finance, sales and stock marts"],
        length: "4–8 weeks",
        visual: "erp",
      },
      {
        title: "Copilot-ready semantic models",
        summary:
          "Power BI models cleaned up, described and structured so Copilot and AI agents give answers that match your reports.",
        deliverables: ["Model review", "Naming and descriptions", "Measures tidy-up", "Q&A test set"],
        length: "1–3 weeks",
        visual: "copilot",
      },
      {
        title: "Governance and security",
        summary:
          "Row-level security, workspace roles, lineage and data quality checks set up with Purview or Unity Catalog.",
        deliverables: ["Access model", "RLS and roles", "Data quality rules", "Lineage view"],
        length: "2–4 weeks",
        visual: "governance",
      },
      {
        title: "Ongoing platform support",
        summary:
          "Monitoring, fixes and a steady list of improvements each month, so the platform keeps up with the business.",
        deliverables: ["Pipeline monitoring", "Monthly improvements", "Incident response"],
        length: "Monthly",
        visual: "support",
      },
    ],
  },
  {
    id: "advisory",
    label: "Advisory",
    audience:
      "You're planning a bigger change and want an independent view before you commit budget.",
    services: [
      {
        title: "Cloud and data transformation roadmap",
        summary:
          "Where you are, where you need to be, and the sequence of projects that gets you there without stopping the business.",
        deliverables: ["Current-state review", "Target state", "Phased roadmap with costs"],
        length: "2–4 weeks",
        visual: "roadmap",
      },
      {
        title: "Enterprise and data architecture",
        summary:
          "Reference architectures, standards and patterns your internal team and vendors can build against.",
        deliverables: ["Reference architecture", "Design standards", "Decision records"],
        length: "Scoped per engagement",
        visual: "architecture",
      },
      {
        title: "Platform and vendor selection",
        summary:
          "Fabric, Databricks or something else — compared on your workloads, your skills and your total cost, not on a sales deck.",
        deliverables: ["Requirements matrix", "Cost model", "Recommendation"],
        length: "1–3 weeks",
        visual: "selection",
      },
      {
        title: "Programme and project delivery",
        summary:
          "Planning, tracking and vendor coordination for data programmes, so deadlines and budgets stay visible.",
        deliverables: ["Delivery plan", "Weekly status", "Risk log"],
        length: "Ongoing",
        visual: "delivery",
      },
    ],
  },
];

export type ArchNode = {
  id: string;
  label: string;
  sub?: string;
  x: number;
  y: number;
  w?: number;
  kind?: "source" | "ingest" | "bronze" | "silver" | "gold" | "serve" | "consume" | "rail";
  detail: string;
};

export type Architecture = {
  id: string;
  label: string;
  summary: string;
  nodes: ArchNode[];
  edges: [string, string][];
};

export const architectures: Architecture[] = [
  {
    id: "fabric",
    label: "Microsoft Fabric lakehouse",
    summary:
      "Our default for teams already on Microsoft 365 and Power BI: one platform, one bill, one copy of the data in OneLake.",
    nodes: [
      { id: "erp", label: "ERP", sub: "SAP, Odoo, D365", x: 70, y: 90, kind: "source", detail: "Finance, sales and inventory tables pulled on a schedule or as changes land." },
      { id: "crm", label: "CRM and apps", sub: "Salesforce, APIs", x: 70, y: 200, kind: "source", detail: "Customer and pipeline data through connectors or REST APIs." },
      { id: "files", label: "Files", sub: "Excel, CSV, SharePoint", x: 70, y: 310, kind: "source", detail: "Spreadsheets that teams still maintain, picked up from SharePoint or OneDrive." },
      { id: "ingest", label: "Data Factory", sub: "Pipelines, copy jobs", x: 290, y: 200, kind: "ingest", detail: "Metadata-driven pipelines: one control table decides what loads, how often and how incrementally." },
      { id: "bronze", label: "Bronze", sub: "Raw, as received", x: 500, y: 200, kind: "bronze", detail: "An untouched copy of every load in Delta format, so any day can be replayed." },
      { id: "silver", label: "Silver", sub: "Cleaned, conformed", x: 690, y: 200, kind: "silver", detail: "Types fixed, duplicates removed, currencies and units conformed, history kept with SCD2." },
      { id: "gold", label: "Gold", sub: "Business-ready", x: 880, y: 200, kind: "gold", detail: "Star schemas for finance, sales and operations, named the way the business talks." },
      { id: "model", label: "Semantic model", sub: "Direct Lake", x: 1070, y: 130, kind: "serve", detail: "One governed model with tested measures, read straight from OneLake without import refreshes." },
      { id: "bi", label: "Power BI + Copilot", sub: "Reports, Q&A", x: 1070, y: 280, kind: "consume", detail: "Reports, alerts and Copilot answers all built on the same definitions." },
      { id: "gov", label: "Governance", sub: "Purview, workspace roles, RLS", x: 690, y: 400, w: 560, kind: "rail", detail: "Who can see what, where data came from and whether it passed quality checks." },
      { id: "ops", label: "Git and deployment pipelines", sub: "Dev, test, prod", x: 690, y: 30, w: 560, kind: "rail", detail: "Every notebook, pipeline and model in Git, promoted through environments, never edited live." },
    ],
    edges: [
      ["erp", "ingest"],
      ["crm", "ingest"],
      ["files", "ingest"],
      ["ingest", "bronze"],
      ["bronze", "silver"],
      ["silver", "gold"],
      ["gold", "model"],
      ["model", "bi"],
    ],
  },
  {
    id: "databricks",
    label: "Azure Databricks + Unity Catalog",
    summary:
      "For heavier engineering, machine learning or multi-cloud estates, with Unity Catalog governing everything in one place.",
    nodes: [
      { id: "db", label: "Databases", sub: "SQL Server, Postgres", x: 70, y: 90, kind: "source", detail: "Operational databases read through change data capture where possible." },
      { id: "stream", label: "Events", sub: "Event Hubs, IoT", x: 70, y: 200, kind: "source", detail: "Streaming data landed continuously, not in nightly batches." },
      { id: "files", label: "Files and APIs", sub: "ADLS, REST", x: 70, y: 310, kind: "source", detail: "Partner files and SaaS APIs dropped into the landing zone." },
      { id: "ingest", label: "Auto Loader + ADF", sub: "Incremental ingestion", x: 290, y: 200, kind: "ingest", detail: "Auto Loader picks up new files exactly once; Data Factory handles database pulls." },
      { id: "bronze", label: "Bronze", sub: "Delta tables", x: 500, y: 200, kind: "bronze", detail: "Raw Delta tables with load metadata on every row." },
      { id: "silver", label: "Silver", sub: "Lakeflow pipelines", x: 690, y: 200, kind: "silver", detail: "Declarative pipelines with expectations that quarantine bad records instead of failing silently." },
      { id: "gold", label: "Gold", sub: "Marts and features", x: 880, y: 200, kind: "gold", detail: "Business marts for BI and feature tables for machine learning, from the same source of truth." },
      { id: "sql", label: "SQL warehouse", sub: "Serverless", x: 1070, y: 130, kind: "serve", detail: "Serverless SQL that scales with demand and stops when nobody is querying." },
      { id: "bi", label: "Power BI", sub: "Reports, ML apps", x: 1070, y: 280, kind: "consume", detail: "Power BI on top of the warehouse, with refreshes triggered when pipelines finish." },
      { id: "uc", label: "Unity Catalog", sub: "Permissions, lineage, audit", x: 690, y: 400, w: 560, kind: "rail", detail: "One catalog for tables, files and models, with lineage from source to report." },
      { id: "ops", label: "Asset bundles and workflows", sub: "CI/CD", x: 690, y: 30, w: 560, kind: "rail", detail: "Jobs and pipelines defined as code and deployed through GitHub Actions or Azure DevOps." },
    ],
    edges: [
      ["db", "ingest"],
      ["stream", "ingest"],
      ["files", "ingest"],
      ["ingest", "bronze"],
      ["bronze", "silver"],
      ["silver", "gold"],
      ["gold", "sql"],
      ["sql", "bi"],
    ],
  },
  {
    id: "erp",
    label: "ERP to dashboard",
    summary:
      "The shortest path from SAP or Odoo to finance and sales reporting people actually use.",
    nodes: [
      { id: "sap", label: "SAP", sub: "ODP, OData", x: 70, y: 120, kind: "source", detail: "SAP tables and extractors read through supported interfaces, never by hand-made exports." },
      { id: "odoo", label: "Odoo", sub: "PostgreSQL, API", x: 70, y: 280, kind: "source", detail: "Odoo read from a replica database or its API, so the live system is never slowed down." },
      { id: "ingest", label: "Pipelines", sub: "Scheduled, incremental", x: 290, y: 200, kind: "ingest", detail: "Only changed records move after the first load, keeping costs and run times small." },
      { id: "bronze", label: "Bronze", sub: "ERP tables, raw", x: 500, y: 200, kind: "bronze", detail: "Cryptic ERP table and column names kept as-is, so nothing is lost in translation." },
      { id: "silver", label: "Silver", sub: "Master data conformed", x: 690, y: 200, kind: "silver", detail: "Customers, products, currencies and units of measure lined up across systems." },
      { id: "gold", label: "Gold", sub: "Finance, sales, stock", x: 880, y: 200, kind: "gold", detail: "General ledger, receivables, payables, sales and inventory marts with plain-English names." },
      { id: "model", label: "Semantic model", sub: "Tested measures", x: 1070, y: 130, kind: "serve", detail: "Revenue, margin and days-sales-outstanding defined once and tested against the ERP." },
      { id: "bi", label: "Dashboards", sub: "Owners, finance, sales", x: 1070, y: 280, kind: "consume", detail: "The Monday report, built once and refreshed automatically." },
      { id: "rec", label: "Reconciliation checks", sub: "Totals match the ERP", x: 690, y: 400, w: 560, kind: "rail", detail: "Every refresh compares totals with the ERP and flags any gap before people see it." },
      { id: "ops", label: "Documentation", sub: "Every field traced to its source", x: 690, y: 30, w: 560, kind: "rail", detail: "A data dictionary that tells finance exactly where each number comes from." },
    ],
    edges: [
      ["sap", "ingest"],
      ["odoo", "ingest"],
      ["ingest", "bronze"],
      ["bronze", "silver"],
      ["silver", "gold"],
      ["gold", "model"],
      ["model", "bi"],
    ],
  },
];

export const approach = [
  {
    title: "Talk",
    body: "A free 30-minute call about your systems, your reports and the decision you're trying to make.",
  },
  {
    title: "Look",
    body: "With read-only access we map your sources, test data quality and find where the numbers drift apart.",
  },
  {
    title: "Propose",
    body: "A written plan with fixed scope, fixed price and a clear finish line. No surprises later.",
  },
  {
    title: "Build",
    body: "Work happens in your own environment, with a short demo every week so you see progress, not promises.",
  },
  {
    title: "Hand over",
    body: "Documentation, training and every line of code in your repository. Your team can run it without us.",
  },
  {
    title: "Support",
    body: "Optional monthly support for monitoring, fixes and the next improvement on the list.",
  },
];

export const principles = [
  {
    title: "Read-only until you say otherwise",
    body: "We start by looking, not changing. Write access comes later, scoped to what the work needs.",
  },
  {
    title: "Everything lives in your tenant",
    body: "Your Microsoft or Databricks account, your storage, your GitHub. Nothing runs on our machines.",
  },
  {
    title: "You own all of it",
    body: "Code, models, documentation and diagrams belong to you from the first commit.",
  },
  {
    title: "Fixed price for fixed scope",
    body: "You know the cost before we start. If the scope changes, we agree it in writing first.",
  },
  {
    title: "Tested and written down",
    body: "Every pipeline has checks and every number has a definition, so nobody has to guess.",
  },
];

export const work = [
  {
    title: "Invoice pipeline for a garment manufacturer",
    status: "In progress",
    body: "A formal-wear manufacturer exporting to the UK kept export and local B2B invoices in separate files. We're building a medallion pipeline that lands every invoice in one place and feeds a single sales view.",
    tags: ["Medallion lakehouse", "Python", "Power BI"],
    image: "/images/work/textile-pipeline.jpg",
    link: "",
  },
  {
    title: "Medical-device market share analysis",
    status: "Sample project",
    body: "A Power BI build on medical-device sales data that cleans duplicate and unmapped invoice lines, tracks market share by product and region, and shows exactly why share went up or down. Every number is reconciled against control totals before it reaches a chart.",
    tags: ["Power BI", "DAX", "Power Query", "Row-level security", "Data quality"],
    image: "/images/work/medtech-market-share.jpg",
    link: "",
  },

];

// "Meet the founders" section. Photos go in /public/images/founder/ (square or 4:5, face centred).
// certs use the codes from the certifications list above. Remove any link you don't want shown.
export const founders = {
  heading: "Meet the founders",
  intro: "Two Microsoft-certified data engineers. When you work with OrbitLake you work with us directly, with no account managers and no hand-offs.",
  people: [
    {
      name: "Zohaib Zeeshan",
      role: "Founder, data engineer",
      photo: "/images/founder/portrait.jpg",
      bio: "Builds the pipelines, models and reports on Microsoft Fabric, Databricks and Power BI, and stays until your team is comfortable running them.",
      note: "Speaker on Microsoft Fabric and Foundry at an international Fabric community meetup, 2026",
      certs: ["DP-600", "DP-700", "DP-800"],
      links: {
        linkedin: "https://www.linkedin.com/in/zohaib-ds/",
        github: "https://github.com/zohaib-ds",
        medium: "https://medium.com/@zohaibzeeshan",
        substack: "https://substack.com/@zohaibzeeshanz",
        reddit: "https://www.reddit.com/user/zohaib-de/",
      },
    },
    {
      name: "Ankit Patel",
      role: "Co-founder, senior data engineer",
      photo: "/images/founder/ankit.jpg",
      bio: "More than a decade of SQL Server and data platform work, now focused on Microsoft Fabric, Snowflake and Power BI.",
      note: "",
      certs: ["DP-600", "DP-700", "DP-800", "PL-300"],
      links: {
        linkedin: "https://www.linkedin.com/in/ankit-patel-0b74b478/",
      },
    },
  ],
};


export const faqs = [
  {
    q: "We're a small business. Is this for us?",
    a: "Yes. The growing-business services are built for companies without a data team. Most start with a health check or a single dashboard pilot, with a fixed price agreed up front.",
  },
  {
    q: "Do you need admin access to our systems?",
    a: "No. We start with read-only access, often to an export or a copy of the data. Anything more is agreed in writing and limited to what the work needs.",
  },
  {
    q: "Who owns the work?",
    a: "You do. Everything is built in your own tenant and repository, documented as we go, and handed over in full at the end.",
  },
  {
    q: "Should we use Microsoft Fabric or Databricks?",
    a: "If you already live in Microsoft 365 and Power BI, Fabric is usually the simpler choice. If you have heavy engineering, machine learning or a multi-cloud estate, Databricks often fits better. An assessment gives you an answer based on your workloads and costs.",
  },
  {
    q: "How do you price projects?",
    a: "After a free call we send a written proposal with fixed scope and a fixed price. Ongoing support is a flat monthly fee.",
  },
  {
    q: "Can you work in our time zone?",
    a: "We work remotely with clients across time zones and agree overlap hours and a weekly demo slot at the start of every project.",
  },
];

export const contact = {
  heading: "Tell us what you're working with",
  body: "Share the systems you use and what you'd like to see. You'll get a reply within one working day with a time for a free 30-minute call.",
  topics: [
    "Data health check",
    "Power BI dashboards",
    "Lakehouse on Fabric or Databricks",
    "Migration",
    "ERP to lakehouse",
    "Copilot-ready semantic model",
    "Advisory",
    "Something else",
  ],
};

// "What we build" scroll section: each card shows an animated example screen.
export const showcase = {
  heading: "What we actually build",
  items: [
    {
      id: "pipelines",
      label: "Pipelines",
      title: "Pipelines that load, check and publish on their own",
      body: "Every night, only the new rows move from SAP, Salesforce and spreadsheets into the lakehouse. Nothing reaches a report until it passes the quality gate.",
      points: ["Incremental loads with watermarks", "Parallel copies, automatic retries", "Bad loads stop before publishing"],
      tags: ["Microsoft Fabric", "Data Factory", "Azure"],
    },
    {
      id: "notebook",
      label: "Transformations",
      title: "Clean, history-keeping data in Spark",
      body: "Duplicates removed, keys standardised, currencies converted, and every change kept as history so you can see what a number was last month.",
      points: ["Slowly changing history (SCD Type 2)", "Delta MERGE, no full reloads", "Tested on real volumes"],
      tags: ["PySpark", "Delta Lake", "Databricks"],
    },
    {
      id: "lineage",
      label: "Lineage",
      title: "Every number traced to its source",
      body: "Click any column and see exactly where it came from, who owns it and who can see it. Auditors and new hires get answers in seconds.",
      points: ["Column-level lineage", "Owners and certified tables", "Row-level access by region"],
      tags: ["Unity Catalog", "Purview", "OneLake"],
    },
    {
      id: "report",
      label: "Reports",
      title: "Reports leaders actually use",
      body: "Revenue, margin and customers on one page, with the reasons behind the change, not just the total.",
      points: ["Built on one certified model", "Variance bridges and targets", "Fast, even on large data"],
      tags: ["Power BI", "DAX", "Direct Lake"],
    },
    {
      id: "model",
      label: "Semantic model",
      title: "Models that Copilot can answer from",
      body: "Measures written once, tested against known values and described in plain words, so AI answers match the reports.",
      points: ["Star schema, clean relationships", "Every measure tested and described", "Copilot answers cite the measure"],
      tags: ["Semantic models", "DAX", "Copilot"],
    },
    {
      id: "health",
      label: "Data health",
      title: "Problems caught before anyone sees them",
      body: "Checks run after every load. When something looks wrong, publishing pauses, the owner is told, and the reports keep yesterday's good numbers.",
      points: ["Volume, freshness and rule checks", "Revenue reconciled to the ERP", "Incidents logged from alert to fix"],
      tags: ["Data quality", "Monitoring", "Reconciliation"],
    },
  ],
};
