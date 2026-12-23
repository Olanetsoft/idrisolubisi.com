export type Role = {
  company: string;
  title: string;
  /** En dash, no spaces, so the period never wraps. */
  period: string;
  location?: string;
  /** The work in each role as short points, for /llms-full.txt only (not shown on the page). From the CV, the brief and the owner. */
  points: string[];
  url?: string;
  /** What the company does, in one line, for /llms-full.txt. */
  about?: string;
};

export const experience: Role[] = [
  {
    company: "Midnight Foundation",
    title: "Developer Educator, Developer Relations",
    points: [
      "AI tooling: Built and open-sourced the Midnight MCP server over a weekend from a support pattern, adding a hosted compiler verification gate (10,000+ downloads, 11,900+ agent tool calls).",
      "AI docs & support insights: Led the AI-retrieval docs overhaul (SSR, llms.txt), ran the docs AI assistant, and used 784 queries (15% unanswered) to drive tutorials and videos.",
      "Production reliability: Kept example repos production-current with SDK migration audits, CI on every repo, release monitoring, on-call rotation, and a 48-hour triage-to-ship runbook landing upstream fixes.",
      "Partner engineering: Led end-to-end partner integrations with engineering leads, fed reproducible findings to Product and Engineering, built create-mn-app (9,000+ npm downloads), and taught at Imperial College London and University of Zurich.",
      "Education programmes: Launched Midnight Academy (1,576 enrolled, 1,120+ certified), Compact Playground, a 12-part video series, and two compile-gated content-bounty cohorts (20 tutorials published).",
    ],
    period: "Sep 2025–Sep 2026",
    location: "Remote",
    url: "https://midnight.network/",
    about: "Midnight is a data-protection blockchain for confidential smart contracts.",
  },
  {
    company: "Axelar / Interop Labs",
    title: "Developer Relations Engineer",
    points: [
      "Solutions architecture: First DevRel engineer on the team; embedded with strategic partner engineering teams from discovery and GTM to production launch.",
      "Developer tooling: Built foundry-axelar-gmp-example, cutting cross-chain integration setup time 55% and driving 500+ weekly developer activations.",
      "Developer support: Supported 100,000+ builders through live integration debugging, talks, and workshops (4.8/5 rating).",
      "Docs & partner workshops: Grew documentation usage 120% with rewritten docs and tutorials; ran workshops with Moralis, Linea, and Scroll, feeding onboarding drop-off data into product priorities.",
    ],
    period: "Apr 2023–Aug 2025",
    location: "Remote",
    url: "https://www.axelar.network/",
    about: "Axelar is a blockchain interoperability network for secure cross-chain communication.",
  },
  {
    company: "Mara",
    title: "Developer Relations Engineer",
    points: [
      "Onboarding & product feedback: Cut developer onboarding time 65% by redesigning the docs-to-production path and establishing a feedback pipeline into product.",
      "Developer academy: Created Mara Academy’s technical courses, growing it to 19,000+ active developers at 85% monthly retention.",
      "Ecosystem growth: Grew the campus club from 0 to 18+ universities, reaching 30,000+ builders across Africa and managing strategic partners.",
    ],
    period: "Jul 2022–Apr 2023",
    location: "Nairobi",
  },
  {
    company: "Luna",
    title: "Backend Engineer",
    points: [
      "Payments architecture: Built a multi-tenant Apache Kafka payment service for 50,000+ web and mobile users across Stripe, PayPal, and bank rails.",
      "Performance & reliability: Improved application performance 63% through profiling, caching, and microservices while holding 99.9% uptime.",
      "APIs & mentorship: Built high-volume APIs and the authentication and encryption layer, and mentored three junior engineers on system design.",
    ],
    period: "Dec 2021–Jul 2022",
    location: "London, remote",
  },
  {
    company: "PhilanthroLab",
    title: "Backend Engineer (promoted to backend team lead)",
    points: [
      "Core backend: Shipped the MVP and improved backend performance 50% using GraphQL, Node.js, Neo4j, and Elasticsearch.",
      "Engineering leadership: Promoted to backend team lead; led technical programmes, system design, code reviews, documentation, and architecture decisions.",
      "Data & automation: Designed an automated data lake processing 100 GB+ a month and automated workflows saving 1,000+ hours a year.",
    ],
    period: "Feb 2021–Dec 2021",
    location: "Dallas, remote",
  },
  {
    company: "Tavia Technologies",
    title: "Software Developer / Support Analyst",
    points: [
      "Enterprise delivery: Built SharePoint and .NET Core (MVC 2.2 to 5.0) solutions for Access Bank and MTN Nigeria.",
      "Process automation: Automated business workflows for enterprise clients and NPDC, saving 900+ hours a year.",
      "Production support: Delivered enterprise support, zero-data-loss database migrations, test-to-production deployments, and handover docs.",
    ],
    period: "Apr 2019–Jan 2021",
    location: "Lagos",
  },
];

export const education = {
  degree: "B.Eng. Electrical & Electronics Engineering",
  school: "Abubakar Tafawa Balewa University, Bauchi, Nigeria",
  year: "2018",
};

/** Communities and events outside his jobs: current ones first, then past. Figures are his confirmed numbers. */
export const community: {
  org: string;
  role: string;
  href: string;
  note?: string;
  current: boolean;
  /** Start date, for /llms-full.txt. */
  since?: string;
  /** A photo of him at their event, or a screenshot of their site, in public/images/community/ (1280x800). */
  image: string;
  /** The one line on the card. */
  summary: string;
  /** More context, for /llms-full.txt. */
  detail?: string;
}[] = [
  {
    org: "Web3 Afrika",
    role: "Founder",
    href: "https://web3afrika.com/",
    note: "15,000+ builders across Africa, backed by Developer DAO",
    current: true,
    since: "May 2022",
    detail: "Organises events and workshops, including the Build Afrika Summit",
    image: "/images/community/web3afrika.jpg",
    summary: "15,000+ builders across Africa",
  },
  {
    org: "Blockfest Africa",
    role: "Partnerships lead",
    href: "https://blockfestafrica.com/",
    note: "Leads the partnership team for the whole event; 12,000 participants in 2025",
    current: true,
    image: "/images/community/blockfest-stage.jpg",
    summary: "12,000 participants in 2025",
  },
  {
    org: "SheCodeAfrica",
    role: "Backend community lead",
    href: "https://shecodeafrica.org/",
    note: "Ran the backend programmes; SheCodeAfrica has 50,000+ members across 15 African countries",
    current: false,
    image: "/images/community/shecodeafrica-hero.jpg",
    summary: "50,000+ members across 15 countries",
  },
  {
    org: "Open Source Community Africa",
    role: "Volunteer",
    href: "https://oscafrica.org/",
    note: "Received the OSCA Hero award",
    current: false,
    detail: "Yaba, Lagos: open source, technical writing and OSCAFEST organising",
    image: "/images/community/osca.jpg",
    summary: "Received the OSCA Hero award",
  },
];

export const stack = [
  {
    label: "Agent harness",
    items: [
      "tool use and MCP servers",
      "context management",
      "orchestration",
      "verification gates",
      "human-in-the-loop approval",
      "safety layers independent of the agent",
      "agent session observability",
      "Claude and OpenAI APIs",
      "Claude Code, Cursor and Codex",
      "local inference with Ollama, GGUF models and RAG",
    ],
  },
  {
    label: "Backend",
    items: [
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "Apache Kafka",
      "RabbitMQ",
      "event-driven and microservice architectures",
      "REST and GraphQL",
      "WebSockets",
      "Neo4j",
      "Elasticsearch",
      ".NET Core and SharePoint (earlier)",
    ],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "Vue", "Vite", "Vitest"],
  },
  {
    label: "Correctness and reliability",
    items: [
      "atomic transactions",
      "optimistic locking",
      "idempotency keys",
      "rate limiting",
      "monitoring and alerting",
      "performance profiling",
      "zero-data-loss migrations",
    ],
  },
  {
    label: "Delivery",
    items: [
      "GitHub Actions CI",
      "Docker",
      "Cloudflare Workers and Vectorize",
      "Vercel",
      "Supabase",
      "release runbooks",
      "on-call rotations",
    ],
  },
  {
    label: "Web3",
    items: ["Solidity", "Foundry", "Compact and zero-knowledge circuits", "cross-chain messaging"],
  },
];
