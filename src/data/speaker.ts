import { site } from "./site";

export type SpeakerBio = {
  id: "short" | "medium" | "full" | "stage";
  label: string;
  badge: string;
  usage: string;
  paragraphs: readonly string[];
};

export type SpeakerMetric = {
  value: string;
  label: string;
};

export type SpeakerTheme = {
  num: string;
  title: string;
  format: string;
  thesis: string;
  sampleTitles: readonly string[];
  idealFor: string;
};

export type SpeakerTakeaway = {
  title: string;
  body: string;
};

export type SpeakerRecognitionItem = {
  by: string;
  title: string;
  kind: string;
  href?: string;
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
  pageTitle: "Speaker profile & press kit",
  description:
    "Official speaker profile, press kit, copy-ready bios, MC stage intro, talk themes, sample clips, headshots, and booking details for Idris Olubisi (@olanetsoft).",
  intro:
    "Official bios, headshots, speaking themes, and booking details for event organisers and media. Copy any bio with one tap and use the length that fits your programme.",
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
  metrics: [
    { value: "7+", label: "years in software engineering & DevRel" },
    { value: "10M+", label: "reads on tutorials & technical guides" },
    { value: "100,000+", label: "developers supported across talks & docs" },
    { value: "15,000+", label: "builders in Web3 Afrika" },
  ] satisfies readonly SpeakerMetric[],
  atAGlance: [
    { text: "Senior Developer Relations & AI Engineer based in London, UK" },
    {
      text: "Founder of Web3 Afrika, a community of 15,000+ builders across Africa",
      href: site.links.web3afrika,
    },
    { text: "Builder of production AI agent systems and open-source MCP tooling" },
    {
      text: "Technical author with 10M+ tutorial reads and 4× freeCodeCamp Top Contributor",
      href: site.links.freecodecamp,
    },
    { text: "Former Backend Lead at SheCodeAfrica (50,000+ women in tech)" },
    {
      text: "International keynote speaker, hackathon judge & UK Global Talent endorsee",
    },
  ] as readonly { text: string; href?: string }[],
  bios: [
    {
      id: "short",
      label: "Short bio",
      badge: "SHORT BIO",
      usage: "Event programmes, agendas, CFPs & social announcements",
      paragraphs: [
        "Idris Olubisi is a Senior Developer Relations and AI Engineer, technical educator, and Founder of Web3 Afrika. He builds AI agent systems, Model Context Protocol (MCP) developer tooling, and technical content read over 10 million times worldwide, helping developers ship production software and grow global careers.",
      ],
    },
    {
      id: "medium",
      label: "Summarised bio",
      badge: "SUMMARISED BIO",
      usage: "Speaker pages, conference websites & partner spotlights",
      paragraphs: [
        "Idris Olubisi is a Senior Developer Relations and AI Engineer, technical educator, and Founder of Web3 Afrika, specialising in AI agents, Model Context Protocol (MCP) developer tooling, open source, and distributed infrastructure.",
        "Across seven years in software engineering and developer relations, Idris has scaled technical adoption for developer platforms worldwide. His tutorials, courses, and open-source guides have reached over 10 million readers across freeCodeCamp, LogRocket, Dev.to, Hashnode, and leading engineering publications.",
        "Beyond shipping production AI agent systems and high-adoption MCP tooling, Idris founded Web3 Afrika (15,000+ builders) and previously served as Backend Lead at SheCodeAfrica (50,000+ women in tech). Known for practical keynotes and live-coding workshops, he helps engineering teams and builders ship faster on a global stage.",
      ],
    },
    {
      id: "full",
      label: "Full bio",
      badge: "FULL BIO",
      usage: "Keynote features, media profiles & long-form press releases",
      paragraphs: [
        "Idris Olubisi is a London-based Senior Developer Relations and AI Engineer, technical educator, and Founder of Web3 Afrika. Working at the intersection of AI agent engineering, developer experience, and community building, he helps engineering teams turn complex infrastructure into tools developers can adopt and ship with confidence.",
        "His technical writing, documentation, and hands-on courses have generated over 10 million reads across freeCodeCamp, LogRocket, Dev.to, Hashnode, and major developer platforms, earning recognition as a four-time freeCodeCamp Top Contributor. Alongside his educational work, Idris builds production AI agent systems, open-source Model Context Protocol (MCP) tooling with thousands of developer downloads, and reliable harnesses for autonomous workflows.",
        "Deeply committed to expanding global access to technology, Idris founded Web3 Afrika, growing it into a community of over 15,000 builders across the continent, and previously served as Backend Lead at SheCodeAfrica, supporting over 50,000 women in tech. Endorsed under the UK Global Talent visa for exceptional talent in digital technology, he brings a proven track record of turning developer feedback into product priorities and ecosystem-wide adoption.",
        "A sought-after keynote speaker, workshop instructor, and guest lecturer, Idris has delivered talks and live-coding sessions across international conferences and universities, inspiring thousands of developers to build in public, contribute to open source, and launch global careers.",
      ],
    },
    {
      id: "stage",
      label: "Stage intro (MC)",
      badge: "STAGE INTRODUCTION",
      usage: "Written to be read aloud when introducing Idris onstage",
      paragraphs: [
        "Our next speaker is a builder who teaches from the code up. Idris Olubisi is a London-based Senior Developer Relations and AI Engineer, and the Founder of Web3 Afrika, a community of more than 15,000 builders across the continent. He builds AI agent systems and open-source MCP developer tooling, and his tutorials and technical guides have been read more than 10 million times by developers around the world. Please join me in welcoming Idris Olubisi.",
      ],
    },
  ] satisfies readonly SpeakerBio[],
  themes: [
    {
      num: "01",
      title: "AI Agent Systems & MCP Tooling",
      format: "Keynote / Technical Talk · 30–40 min",
      thesis:
        "Most AI agent demos look impressive until they meet real users and production edge cases. This track breaks down the engineering harness that makes autonomous systems reliable: Model Context Protocol (MCP) servers, verification gates, idempotency, and observability.",
      sampleTitles: [
        "Beyond the Prompt: Designing Reliable AI Agent Harnesses & MCP Tooling",
        "From Weekend Tool to 10,000+ Downloads: Building MCP Servers Developers Trust",
        "Safety, Verification & Observability for Production AI Agents",
      ],
      idealFor: "AI & engineering conferences, technical leads, platform teams",
    },
    {
      num: "02",
      title: "Hands-On AI & Agent Engineering",
      format: "Live-Coding Workshop · 60–90 min",
      thesis:
        "A practical, code-first workshop that takes developers past chat prompts into working autonomous workflows. Attendees build, test, and ship an agent with structured tool calling, guardrails, and failure recovery right in the room.",
      sampleTitles: [
        "Build Your First AI Agent: From Prompt to Autonomous Action",
        "Build and Ship Your First MCP Server in 60 Minutes",
        "Making Your Docs & Developer Platform Ready for AI Agents",
      ],
      idealFor: "Developer summits, hackathons, engineering offsites & bootcamps",
    },
    {
      num: "03",
      title: "Developer Relations, Education & Ecosystem Adoption",
      format: "Talk / Workshop · 30–45 min",
      thesis:
        "Great developer relations sits close to the code. Drawing on lessons from technical writing read over 10 million times, open-source developer tools, and supporting 100,000+ builders, this track shows how to turn developer friction into measurable product adoption.",
      sampleTitles: [
        "Developer Relations That Ships Adoption (Not Just Noise)",
        "Writing Technical Content That Reaches Millions and Converts Builders",
        "Building High-Retention Developer Communities From Zero to Thousands",
      ],
      idealFor: "DevRel conferences, startup founders, product & ecosystem teams",
    },
    {
      num: "04",
      title: "Global Tech Careers Through Open Source & Community",
      format: "Keynote · 30–45 min",
      thesis:
        "How do you grow from a local builder into speaking, shipping, and leading on a global stage? A candid, tactical keynote on turning open-source contributions, consistent writing, and community leadership into a global career engine.",
      sampleTitles: [
        "Beyond Borders: Building a Global Tech Career From Anywhere",
        "Open Source, Content & Community as a Career Engine",
        "Build It First, Then Teach It: Compounding Credibility as an Engineer",
      ],
      idealFor: "Mainstage keynotes, university lectures, global talent & tech summits",
    },
  ] satisfies readonly SpeakerTheme[],
  takeaways: [
    {
      title: "Frameworks from production",
      body: "Grounded in building real AI agent harnesses, MCP servers, and backend systems, so audiences leave with patterns they can ship the next day.",
    },
    {
      title: "Code-first clarity",
      body: "Complex systems broken down into crisp mental models and live demos that hold the room for both senior engineers and emerging builders.",
    },
    {
      title: "Builder & ecosystem perspective",
      body: "Combines seven years of hands-on engineering with scaling technical education to 10M+ reads and communities of 15,000+ developers.",
    },
    {
      title: "Tailored to your room",
      body: "Every keynote, workshop, or panel is calibrated around your audience’s technical depth, event theme, and practical goals.",
    },
  ] satisfies readonly SpeakerTakeaway[],
  stages: [
    "Global AI, software & developer conferences",
    "Developer relations & open-source summits",
    "Engineering offsites & internal technical talks",
    "Universities & international summer schools",
    "Startup, Web3 & developer ecosystem forums",
    "Technical podcasts, panels & fireside streams",
  ] as const,
  formats: [
    "Keynote addresses",
    "Technical deep dives",
    "Live-coding workshops",
    "Panels & fireside chats",
    "University guest lectures",
    "Podcasts & interviews",
  ] as const,
  /** Two curated on-camera recordings from `src/data/videos.ts` (AI/MCP workshop + DevRel). */
  sampleVideoIds: ["oBxiSKL4NeA", "f-rWEHVmfDw"] as const,
  recognitions: [
    {
      by: "Business Insider Africa",
      title:
        "Meet Idris Olubisi, the Nigerian Web3 pioneer building Africa’s next generation of tech talent",
      kind: "Feature profile",
      href: "https://africa.businessinsider.com/local/lifestyle/meet-idris-olubisi-the-nigerian-web3-pioneer-building-africas-next-generation-of-tech/w89mmn5",
    },
    {
      by: "BusinessDay Weekender",
      title:
        "The builder who teaches: inside the mind of the engineer shaping Africa’s Web3 future",
      kind: "Press feature",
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
      kind: "Founder spotlight",
      href: "https://technext24.com/founders-spotlight/idris-olubisi-championing-web3-africa/",
    },
  ] satisfies readonly SpeakerRecognitionItem[],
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
} as const;
