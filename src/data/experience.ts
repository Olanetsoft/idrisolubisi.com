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
      "Built and open-sourced the Midnight MCP server over a weekend from a pattern seen in support, with a hosted compiler verification gate so AI coding assistants returned code that compiles: 10,000+ downloads, 11,900+ agent tool calls.",
      "Led the docs overhaul for AI retrieval (server-side rendering, llms.txt), ran the docs AI assistant, and used 784 of its questions (15% unanswered) to decide which docs, tutorials and videos to produce.",
      "Kept example repositories production-current: SDK migration audit, CI on every repo, release monitoring, on-call rotation and a 48-hour triage, fix, test, ship runbook, landing fixes upstream.",
      "Ran partner integrations end to end with engineering leads, fed reproducible findings back to Product and Engineering, built create-mn-app (9,000+ npm downloads), and taught a University of Zurich summer school session.",
      "Launched Midnight Academy (1,576 enrolled, 1,120+ certified), Compact Playground, a 12-part video series, and two compile-gated content-bounty cohorts (20 tutorials published in the second cohort).",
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
      "First developer-relations engineer on the team. Acted as solution architect inside strategic partner engineering teams, designing and validating technical blueprints from discovery and GTM to production launch.",
      "Built foundry-axelar-gmp-example, cutting cross-chain integration setup time 55% and driving 500+ weekly developer activations.",
      "Supported 100,000+ developers and builders through hands-on integration debugging, talks and workshops, rated 4.8/5.",
      "Grew documentation usage 120% with rewritten docs and interactive tutorials; ran live workshops with partners including Moralis, Linea and Scroll, feeding onboarding drop-off data into product priorities.",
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
      "Cut developer onboarding time 65% by redesigning the docs-to-production path, and set up a feedback pipeline into product.",
      "Created Mara Academy’s technical courses, growing it to 19,000+ active developers at 85% monthly retention.",
      "Grew the campus club from 0 to 18+ universities, reached 30,000+ developers and builders across Africa, and managed strategic partners.",
    ],
    period: "Jul 2022–Apr 2023",
    location: "Nairobi",
  },
  {
    company: "Luna",
    title: "Backend Engineer",
    points: [
      "Built a multi-tenant payment service on Apache Kafka for 50,000+ users across web and mobile, integrating Stripe, PayPal and bank payments.",
      "Improved application performance 63% through bottleneck analysis, caching and microservices, and held 99.9% uptime with monitoring and alerting.",
      "Built APIs for high-volume traffic and the authentication and encryption layer, and mentored three junior engineers on system design.",
    ],
    period: "Dec 2021–Jul 2022",
    location: "London, remote",
  },
  {
    company: "PhilanthroLab",
    title: "Backend Engineer (promoted to backend team lead)",
    points: [
      "Built most of the backend infrastructure, shipped the MVP, and improved performance 50% with GraphQL, Node.js, Neo4j and Elasticsearch.",
      "Promoted to backend team lead, then led technical programmes, system design, code reviews, documentation and architecture decisions.",
      "Designed an automated data lake processing 100 GB+ a month, and automated workflows saving 1,000+ hours a year.",
    ],
    period: "Feb 2021–Dec 2021",
    location: "Dallas, remote",
  },
  {
    company: "Tavia Technologies",
    title: "Software Developer / Support Analyst",
    points: [
      "Built enterprise SharePoint and .NET Core (MVC 2.2 to 5.0) solutions for Access Bank and MTN Nigeria (part of MTN Group, Africa’s largest mobile operator).",
      "Automated business processes for these clients and NPDC (the exploration and production arm of NNPC, Nigeria’s national oil company), saving 900+ hours a year.",
      "Provided enterprise support, ran test-to-production deployments and database migrations with zero data loss, and wrote handover docs.",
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
