import { site } from "./site";

export type SpeakerBio = {
  id: "short" | "medium" | "full" | "stage";
  label: string;
  usage: string;
  paragraphs: readonly string[];
};

export type SpeakerSession = {
  title: string;
  format: string;
  abstract: string;
};

export type SpeakerRecognitionItem = {
  by: string;
  title: string;
  kind: string;
  href?: string;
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
    "Official speaker profile, copy-ready bios, headshots, speaking clips, and organiser links for Idris Olubisi (@olanetsoft).",
  intro:
    "Official bios, headshots, speaking details, and links for event organisers and media. Copy what fits your programme.",
  speakerTitle: "Senior Developer Relations & AI Engineer · Founder, Web3 Afrika",
  oneLiner:
    "UK-based Senior Developer Relations & AI Engineer, technical educator (10M+ reads), and Founder of Web3 Afrika, bridging software engineering, AI, Web3, and developer ecosystems.",
  /** Original full-resolution headshot linked in the speaker profile doc. */
  headshotDriveUrl:
    "https://drive.google.com/file/d/1EAExJarDf13Y7cjYIflXU97izVeVu4ZR/view?usp=sharing",
  headshotFileName: "DSC09705.jpg",
  headshotGalleryUrl: site.links.photos,
  facts: [
    { label: "Name", value: site.name },
    { label: "Pronouns", value: site.profile.pronouns },
    { label: "Based in", value: "United Kingdom" },
    { label: "Handle", value: `@${site.handle}` },
    { label: "Status", value: site.status },
  ],
  bios: [
    {
      id: "short",
      label: "Short bio",
      usage: "Event programmes, CFPs & speaker cards",
      paragraphs: [
        "Idris Olubisi is a UK-based Senior Developer Relations and AI Engineer, technical writer (10M+ reads), and Founder of Web3 Afrika. Across software engineering, AI, open source, and Web3 infrastructure, he builds developer tools, AI agents, and education programmes that help engineers ship real products and grow global careers.",
      ],
    },
    {
      id: "medium",
      label: "Summarised bio",
      usage: "Conference websites & partner spotlights",
      paragraphs: [
        "Idris Olubisi is a UK-based Senior Developer Relations and AI Engineer, technical educator, and Founder of Web3 Afrika, working across backend engineering, developer tooling, AI agents, Model Context Protocol (MCP), open source, and distributed infrastructure.",
        "Over seven years in engineering and developer relations, Idris has helped scale adoption for developer platforms worldwide. His tutorials, documentation, and hands-on courses have reached over 10 million readers across freeCodeCamp, LogRocket, Dev.to, Hashnode, and leading technical publications.",
        "He founded Web3 Afrika, growing a community with 15,000+ global social reach, and previously served as Backend Lead at SheCodeAfrica (50,000+ women in tech). Known for clear keynotes and practical live-coding workshops, he helps builders and teams ship faster on a global stage.",
      ],
    },
    {
      id: "full",
      label: "Full bio",
      usage: "Keynote features, podcasts & press releases",
      paragraphs: [
        "Idris Olubisi is a UK-based Senior Developer Relations and AI Engineer, technical educator, and Founder of Web3 Afrika. With seven years spanning backend engineering, developer experience, open source, Web3, and AI, he helps engineering teams turn complex infrastructure into tools developers can adopt and ship with confidence.",
        "His technical writing, documentation, and courses have generated over 10 million reads across freeCodeCamp, LogRocket, Dev.to, Hashnode, and major developer platforms, earning recognition as a four-time freeCodeCamp Top Contributor. Alongside his education work, Idris builds developer tooling, AI agent systems, and open-source Model Context Protocol (MCP) infrastructure used by thousands of builders.",
        "Deeply committed to developer communities, Idris founded Web3 Afrika, building a global reach of 15,000+ across social and community channels, and previously served as Backend Lead at SheCodeAfrica, supporting over 50,000 women in tech. Endorsed under the UK Global Talent visa for exceptional talent in digital technology, he regularly bridges community feedback with product strategy and partner ecosystems.",
        "An international keynote speaker, live-coding workshop instructor, hackathon judge, and guest lecturer, Idris has spoken across global conferences and universities, helping developers turn open source, technical writing, and community leadership into lasting careers.",
      ],
    },
    {
      id: "stage",
      label: "Stage intro (MC)",
      usage: "Ready to read aloud when introducing Idris onstage",
      paragraphs: [
        "Our next speaker is an engineer who builds first and teaches from the code up. Idris Olubisi is a UK-based Senior Developer Relations and AI Engineer and the Founder of Web3 Afrika. Across software engineering, AI, open source, and Web3, he builds developer tooling, AI agents, and technical education read more than 10 million times by developers around the world. Please join me in welcoming Idris Olubisi.",
      ],
    },
  ] satisfies readonly SpeakerBio[],
  topics: [
    "AI & AI agents",
    "MCP & developer tooling",
    "Developer relations & education",
    "Backend & Web3 infrastructure",
    "Open source & technical writing",
    "Global tech careers",
  ],
  sessions: [
    {
      title: "Build Your First AI Agent: From Prompt to Autonomous Action",
      format: "Workshop · 60–90 min",
      abstract:
        "A hands-on coding workshop taking developers past chat prompts into working autonomous software, covering structured tool calling, guardrails, and failure recovery.",
    },
    {
      title: "Beyond the Prompt: Reliable AI Agent Systems & MCP Tooling",
      format: "Keynote / Talk · 30–40 min",
      abstract:
        "A practical breakdown of what makes AI agents dependable in production, from Model Context Protocol (MCP) servers and verification gates to idempotency and observability.",
    },
    {
      title: "Developer Relations That Actually Ships Adoption",
      format: "Talk / Workshop · 30–45 min",
      abstract:
        "Lessons from 10M+ tutorial reads, open-source tooling, and developer communities on turning real engineering friction into docs, samples, and ecosystem growth.",
    },
    {
      title: "Building a Global Tech Career Through Open Source, Content & Community",
      format: "Keynote · 30–45 min",
      abstract:
        "A tactical keynote on using open-source contributions, consistent technical writing, and community leadership to build a global career from anywhere.",
    },
  ] satisfies readonly SpeakerSession[],
  /** Two curated recordings from `src/data/videos.ts` (NIGHT vs DUST tutorial + live Axelar developer workshop). */
  sampleVideoIds: ["CPquHr_p5Y0", "j6KF0qWJw08"] as const,
  logisticsSummary:
    "Keynotes, technical talks, live-coding workshops, panels, fireside chats & university lectures · In-person & virtual · English & Yoruba · Slides shared in advance.",
  recognitions: [
    {
      by: "Business Insider Africa",
      title:
        "Meet Idris Olubisi, the Nigerian Web3 pioneer building Africa’s next generation of tech talent",
      kind: "Feature",
      href: "https://africa.businessinsider.com/local/lifestyle/meet-idris-olubisi-the-nigerian-web3-pioneer-building-africas-next-generation-of-tech/w89mmn5",
    },
    {
      by: "BusinessDay Weekender",
      title:
        "The builder who teaches: inside the mind of the engineer shaping Africa’s Web3 future",
      kind: "Feature",
      href: "https://businessday.ng/bd-weekender/article/the-builder-who-teaches-inside-the-mind-of-the-engineer-shaping-africas-web3-future/",
    },
    {
      by: "Tech Nation / UK Home Office",
      title: "UK Global Talent visa, endorsed for exceptional talent in digital technology",
      kind: "Endorsement",
    },
    {
      by: "freeCodeCamp",
      title: "Named a Top Open Source Contributor four times (2021, 2022, 2023 & 2025)",
      kind: "Award",
      href: "https://www.freecodecamp.org/news/freecodecamp-top-open-source-contributors-2025/",
    },
    {
      by: "GitHub Stars",
      title: "Nominated as a GitHub Star for open-source and developer community impact",
      kind: "Nomination",
      href: "https://x.com/olanetsoft/status/1431212394894827522",
    },
    {
      by: "Hashnode",
      title: "Top 10 Writer and Top Reader awards among 50,000+ active community members",
      kind: "Awards",
      href: "https://blog.idrisolubisi.com/2021-in-review-the-good-the-bad-and-the-ugly",
    },
    {
      by: "Open Source Community Africa",
      title: "OSCA Hero Award for open-source leadership and community contribution",
      kind: "Honour",
      href: "https://oscafrica.org/",
    },
    {
      by: "Technext",
      title: "Idris Olubisi is championing Web3 inclusion in Africa beyond limits",
      kind: "Spotlight",
      href: "https://technext24.com/founders-spotlight/idris-olubisi-championing-web3-africa/",
    },
  ] satisfies readonly SpeakerRecognitionItem[],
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
} as const;
