import { site } from "./site";

export type SpeakerBio = {
  id: "short" | "intro" | "summary" | "full";
  label: string;
  usage: string;
  paragraphs: readonly string[];
};

export type SpeakerSession = {
  title: string;
  format: string;
  audience: string;
  abstract: string;
};

export type SpeakerLogisticsItem = {
  label: string;
  value: string;
};

export type SpeakerLink = {
  category: string;
  display: string;
  href: string;
};

export type OrganiserHandle = {
  platform: string;
  handle: string;
  copyValue: string;
  href?: string;
};

export function countWords(paragraphs: readonly string[]): number {
  return paragraphs.join(" ").trim().split(/\s+/).filter(Boolean).length;
}

export const speaker = {
  path: "/speaker",
  url: `${site.url}/speaker`,
  pageTitle: "Speaker profile",
  description:
    "Official speaker profile, copy-ready bios, talk abstracts, sample clips, high-resolution headshots, and organiser links for Idris Olubisi (@olanetsoft).",
  speakerTitle: "Senior Developer Relations & AI Engineer · Founder, Web3 Afrika",
  oneLiner:
    "Senior Developer Relations & AI Engineer and Founder of Web3 Afrika, building AI agent systems, MCP tooling, and developer education with 10M+ reads.",
  /** Original full-resolution headshot linked in the speaker profile doc. */
  headshotDriveUrl:
    "https://drive.google.com/file/d/1EAExJarDf13Y7cjYIflXU97izVeVu4ZR/view?usp=sharing",
  headshotFileName: "DSC09705.jpg",
  headshotGalleryUrl: site.links.photos,
  facts: [
    { label: "Name", value: site.name },
    { label: "Pronouns", value: site.profile.pronouns },
    { label: "Based in", value: `${site.location}, UK` },
    { label: "Handle", value: `@${site.handle}` },
    { label: "Visa / travel", value: site.status },
  ],
  bios: [
    {
      id: "short",
      label: "Short bio",
      usage: "CFPs, social cards & speaker badges",
      paragraphs: [
        "Idris Olubisi is a Senior Developer Relations and AI Engineer, technical author (10M+ tutorial reads), and Founder of Web3 Afrika, building AI agent systems, MCP tooling, and developer ecosystems.",
      ],
    },
    {
      id: "intro",
      label: "Event intro",
      usage: "MC stage introductions & event websites",
      paragraphs: [
        "Idris Olubisi is a Senior Developer Relations and AI Engineer, technical writer, and Founder of Web3 Afrika. He builds AI agent systems, MCP developer tooling, and technical education that has reached over 10 million readers worldwide. He speaks and runs hands-on workshops globally, helping developers turn complex infrastructure into real products and global careers.",
      ],
    },
    {
      id: "summary",
      label: "Summarised bio",
      usage: "Conference programmes & partner spotlights",
      paragraphs: [
        "Idris Olubisi is a Senior Developer Relations and AI Engineer, technical educator, and Founder of Web3 Afrika, specialising in AI agents, Model Context Protocol (MCP) developer tooling, open source, and distributed infrastructure.",
        "Across seven years in software engineering and developer relations, Idris has scaled technical adoption for developer platforms worldwide. His tutorials, courses, and open-source guides have reached over 10 million readers across freeCodeCamp, LogRocket, Dev.to, Hashnode, and leading engineering publications.",
        "Beyond building production AI agent systems and high-adoption MCP tooling, Idris founded Web3 Afrika, a community of 15,000+ builders across Africa, and previously served as Backend Lead at SheCodeAfrica (50,000+ women in tech). Known for practical keynotes, live-coding workshops, and clear technical storytelling, he helps developers and engineering teams ship faster and build global careers.",
      ],
    },
    {
      id: "full",
      label: "Full bio",
      usage: "Keynote features, podcasts & press releases",
      paragraphs: [
        "Idris Olubisi is a London-based Senior Developer Relations and AI Engineer, technical educator, and Founder of Web3 Afrika. Working at the intersection of AI agent engineering, developer experience, and community building, he helps engineering teams turn complex infrastructure into tools developers can adopt and ship with confidence.",
        "His technical writing, documentation, and hands-on courses have generated over 10 million reads across freeCodeCamp, LogRocket, Dev.to, Hashnode, and major developer platforms. Alongside his educational work, Idris builds production AI agent systems, open-source Model Context Protocol (MCP) tooling with thousands of developer downloads, and developer harnesses designed for reliable autonomous workflows.",
        "Deeply committed to expanding global access to technology, Idris founded Web3 Afrika, growing it into a community of over 15,000 builders across the continent, and previously served as Backend Lead at SheCodeAfrica, supporting over 50,000 women in tech. He also brings a proven track record of translating developer feedback into product priorities, partner integrations, and ecosystem-wide adoption programs.",
        "A sought-after keynote speaker, workshop instructor, and guest lecturer, Idris has delivered talks and live-coding sessions across international conferences and universities, inspiring thousands of developers to build in public, contribute to open source, and launch global careers.",
      ],
    },
  ] satisfies readonly SpeakerBio[],
  sessions: [
    {
      title: "Build Your First AI Agent: From Prompt to Autonomous Action",
      format: "Workshop · 60–90 min",
      audience: "Developers & builders",
      abstract:
        "Move beyond chat prompts into working autonomous software. In this hands-on workshop, attendees design and build an AI agent with structured tool calling, verification guardrails, and failure recovery, leaving with a working agent workflow they can adapt to real engineering tasks.",
    },
    {
      title: "Beyond the Prompt: Reliable AI Agent Systems & MCP Tooling",
      format: "Keynote / Talk · 30–40 min",
      audience: "Engineers & technical leads",
      abstract:
        "Most AI agent demos look impressive until they meet real users and production edge cases. This session breaks down the harness that makes agents dependable, from Model Context Protocol (MCP) servers and verification gates to idempotency and observability, so teams can ship AI workflows developers actually trust.",
    },
    {
      title: "Developer Relations That Scales Adoption",
      format: "Talk / Workshop · 30–45 min",
      audience: "DevRel, founders & product teams",
      abstract:
        "Great developer relations sits close to the code. Drawing on lessons from technical writing read over 10 million times, open-source developer tools, and communities of thousands of builders, this talk covers how to turn friction points into docs, samples, tooling, and community programs that drive real adoption.",
    },
    {
      title: "Building a Global Tech Career Through Open Source, Content & Community",
      format: "Keynote · 30–45 min",
      audience: "All audiences & tech conferences",
      abstract:
        "How do you grow from a local developer to speaking, building, and working on a global stage? This keynote shares the practical playbook behind using open source, consistent technical writing, and community leadership as a career engine, with actionable steps builders can apply regardless of where they start.",
    },
  ] satisfies readonly SpeakerSession[],
  /** Two curated on-camera recordings from `src/data/videos.ts` (AI/MCP workshop + DevRel). */
  sampleVideoIds: ["oBxiSKL4NeA", "f-rWEHVmfDw"] as const,
  logistics: [
    {
      label: "Formats",
      value:
        "Keynotes, technical talks, live-coding workshops, panels, fireside chats, and guest lectures (in-person & virtual).",
    },
    {
      label: "Languages",
      value: "English (fluent) and Yoruba.",
    },
    {
      label: "Travel base",
      value: "London, UK (UK Global Talent; available for international travel).",
    },
    {
      label: "Slides & demos",
      value: "Live demos supported; slides shared in advance via PDF or SpeakerDeck.",
    },
  ] satisfies readonly SpeakerLogisticsItem[],
  links: [
    {
      category: "LinkedIn",
      display: "linkedin.com/in/idris-olubisi",
      href: site.links.linkedin,
    },
    {
      category: "X / Twitter",
      display: "x.com/olanetsoft",
      href: site.links.x,
    },
    {
      category: "GitHub",
      display: "github.com/Olanetsoft",
      href: site.links.github,
    },
    {
      category: "YouTube",
      display: "youtube.com/@olanetsoft",
      href: site.links.youtubeChannel,
    },
    {
      category: "Sessionize",
      display: "sessionize.com/olanetsoft",
      href: site.links.sessionize,
    },
    {
      category: "Technical Blog",
      display: "blog.idrisolubisi.com",
      href: site.links.blog,
    },
    {
      category: "Linktree / Publications",
      display: "linktr.ee/olanetsoft",
      href: site.links.linktree,
    },
    {
      category: "Portfolio",
      display: "idrisolubisi.com",
      href: `${site.url}/`,
    },
    {
      category: "Talk Videos (Playlist)",
      display: "YouTube talks playlist",
      href: site.links.youtube,
    },
    {
      category: "Headshot Gallery",
      display: "Google Drive folder",
      href: site.links.photos,
    },
  ] satisfies readonly SpeakerLink[],
  organiserHandles: [
    {
      platform: "Discord",
      handle: "olanetsoft",
      copyValue: "olanetsoft",
    },
    {
      platform: "Telegram",
      handle: "@olanetsoft",
      copyValue: "https://t.me/olanetsoft",
      href: "https://t.me/olanetsoft",
    },
  ] satisfies readonly OrganiserHandle[],
  topics: [
    "AI agents & autonomous systems",
    "Applied AI & developer tooling",
    "Model Context Protocol (MCP)",
    "Developer relations & adoption",
    "Global tech careers",
    "Hands-on workshops & keynotes",
  ],
} as const;
