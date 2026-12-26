import { site } from "./site";

export type SpeakerBio = {
  id: "oneliner" | "short" | "medium" | "full" | "stage";
  label: string;
  usage: string;
  paragraphs: readonly string[];
};

export type SpeakerSession = {
  title: string;
  area: string;
  format: string;
  abstract: string;
};

export type SpeakerStageItem = {
  event: string;
  year: string;
  role: string;
  href?: string;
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
    "Official speaker profile, copy-ready bios, talk abstracts, sample clips, headshots, and organiser links for Idris Olubisi (@olanetsoft).",
  intro:
    "Official bios, headshots, talk abstracts, and links for event organisers and media. Copy the version that fits your programme.",
  speakerTitle: "Software & AI Engineer, Developer Relations Lead, Founder of Web3 Afrika",
  /** Original full-resolution headshot linked in the speaker profile doc. */
  headshotDriveUrl:
    "https://drive.google.com/file/d/1EAExJarDf13Y7cjYIflXU97izVeVu4ZR/view?usp=sharing",
  headshotFileName: "DSC09705.jpg",
  headshotGalleryUrl: site.links.photos,
  facts: [
    { label: "Name", value: site.name },
    { label: "Pronouns", value: site.profile.pronouns },
    { label: "Based in", value: "United Kingdom" },
    { label: "Handle", value: `@${site.handle}`, mono: true },
    { label: "Formats", value: "Keynotes, talks & workshops" },
  ] as readonly { label: string; value: string; mono?: boolean }[],
  bios: [
    {
      id: "oneliner",
      label: "One-liner",
      usage: "Speaker banners and social cards",
      paragraphs: [
        "Idris Olubisi is a software and AI engineer and developer relations lead based in the UK whose tutorials and content have over 10 million reach.",
      ],
    },
    {
      id: "short",
      label: "Short",
      usage: "Event programmes and CFPs",
      paragraphs: [
        "Idris Olubisi is a software and AI engineer and developer relations lead based in the UK, with seven years across backend systems, Web3 infrastructure and AI agent tooling. His tutorials and content have over 10 million reach, he has given 100+ talks and workshops, and he founded Web3 Afrika, a developer community with 15,000+ reach.",
      ],
    },
    {
      id: "medium",
      label: "Summarised",
      usage: "Conference websites and partner spotlights",
      paragraphs: [
        "Idris Olubisi is a software and AI engineer and developer relations lead based in the UK. Over seven years he has built backend systems, including a multi-tenant payment service used by 50,000+ people, and led developer adoption for blockchain infrastructure, where he was the first developer relations hire at a cross-chain protocol and supported 100,000+ developers.",
        "His tutorials and content have over 10 million reach, and he has given 100+ talks and workshops at events including Devcon, ETHCC, CityJS and DevFest. His recent work is on AI agents that take real actions: an open-source MCP server that passed 10,000 downloads, and Agent Lookout, a dashboard for coding agents.",
        "He founded Web3 Afrika, a developer community with 15,000+ reach that connects African talent with the wider industry.",
      ],
    },
    {
      id: "full",
      label: "Full",
      usage: "Keynote features, podcasts and press releases",
      paragraphs: [
        "Idris Olubisi is a software and AI engineer and developer relations lead based in the UK. He learned to code on a phone while studying electrical engineering, and has since spent seven years building software and teaching developers how to use it.",
        "On the engineering side, he has built a multi-tenant payment service used by 50,000+ people and run an AI agent platform that traded real funds for close to 100 users. His open-source work includes an MCP server that passed 10,000 downloads and Agent Lookout, a local dashboard for Claude Code and Codex sessions.",
        "In developer relations, he was the first hire in the function at a cross-chain protocol, where he supported 100,000+ developers and cut integration setup time by 55% with one reference implementation. He later launched a developer academy from zero that enrolled 1,576 builders and certified more than 1,120 of them.",
        "His tutorials and content have over 10 million reach. He has given 100+ talks and workshops, at Devcon, ETHCC, CityJS, OsmoCon in Paris, Imperial College London, DevFest events across Africa and the University of Zurich summer school.",
        "He founded Web3 Afrika, a developer community with 15,000+ reach, is an Open Source Community Africa (OSCA) Hero, and is a member of the Developer DAO Editorial Guild.",
      ],
    },
    {
      id: "stage",
      label: "Stage intro (MC)",
      usage: "Ready to read aloud onstage",
      paragraphs: [
        "Our next speaker learned to code on a phone while he was at university. Since then, he has spent seven years building backend systems and teaching developers new technology. His tutorials and content have over ten million reach. He has given over a hundred talks and workshops from Devcon to DevFest, founded a developer community with fifteen thousand reach, and today builds tools for AI agents that take real actions. Please welcome Idris Olubisi.",
      ],
    },
  ] satisfies readonly SpeakerBio[],
  topics: [
    "AI agents & harnesses",
    "Developer relations & adoption",
    "Engineering & open source",
    "Backend & Web3 infrastructure",
    "Technical writing & education",
    "Global tech careers",
  ],
  sessions: [
    {
      title: "Your AI Agent Isn’t Dumb. It’s Missing a Harness.",
      area: "AI agents",
      format: "Talk, 30–40 min",
      abstract:
        "Most agent failures come from what surrounds the model, not the model itself. Drawing on an agent platform that traded real funds and an MCP server that passed 10,000 downloads, Idris shows the parts of a harness (tools, limits, verification and human approval) and how to add each one to your own agent.",
    },
    {
      title: "From First Call to First Deploy: Measuring Developer Adoption",
      area: "Developer relations",
      format: "Talk, 25–30 min",
      abstract:
        "Developer relations is judged by what developers ship, not by impressions or follower counts. Idris shows how one reference implementation cut integration setup time by 55%, and how reading 784 questions developers asked a docs assistant decided which docs, tutorials and videos to build next.",
    },
    {
      title: "Build the Tool You Keep Explaining",
      area: "Engineering & open source",
      format: "Workshop, 60–90 min",
      abstract:
        "Many useful open-source tools start as an answer someone gave a hundred times. This workshop follows a repeated support question that became an MCP server in a weekend, and covers how to scope, ship, document, measure and eventually retire a developer tool.",
    },
    {
      title: "Building a Global Tech Career from Anywhere",
      area: "Careers",
      format: "Keynote or talk, 20–30 min",
      abstract:
        "Engineers outside the usual tech hubs can work on global teams, and the route is more practical than most people are told. From learning to code on a phone to seven years of international roles, Idris covers the proof of work, writing, community and interview habits that get developers hired across borders.",
    },
  ] satisfies readonly SpeakerSession[],
  /** Two curated recordings from `src/data/videos.ts` (NIGHT vs DUST tutorial + live Axelar developer workshop). */
  sampleVideoIds: ["CPquHr_p5Y0", "j6KF0qWJw08"] as const,
  logisticsSummary:
    "Over 100 talks and workshops across keynotes, technical sessions, live coding, panels, and university lectures, in person or virtual, in English and Yoruba.",
  selectedStages: [
    {
      event: "DevFest Abuja",
      year: "2026",
      role: "Speaker: “Your AI Agent Isn’t Dumb. It’s Missing a Harness.”",
    },
    {
      event: "University of Zurich International Summer School",
      year: "2026",
      role: "Guest lecture: “How a public blockchain keeps secrets, with Midnight”",
      href: "https://www.linkedin.com/posts/idris-olubisi_midnight-zeroknowledge-blockchain-activity-7483847149529624576-rScf",
    },
    {
      event: "Imperial College London (UK AI Agent Hack)",
      year: "2025",
      role: "Workshop: Building privacy-preserving apps with ZK proofs (400+ builders)",
      href: "https://www.linkedin.com/posts/idris-olubisi_flew-to-london-gave-a-workshop-at-imperial-activity-7405279282857529344-tn2N",
    },
    {
      event: "ETHCC",
      year: "2025",
      role: "Speaker",
    },
    {
      event: "Blockfest Africa",
      year: "2025",
      role: "Keynote: “Beyond H-1B: building global tech careers from Africa”",
      href: "https://businessday.ng/news/article/blockfest-africa-2025-draws-12000-participants-strengthens-africas-web3-voice/",
    },
    {
      event: "Devcon",
      year: "2024",
      role: "Speaker",
    },
    {
      event: "OsmoCon, Paris",
      year: "2023",
      role: "Speaker: Cross-chain interoperability",
      href: "https://www.youtube.com/watch?v=MyhX9-F51V4",
    },
    {
      event: "CityJS Conference",
      year: "2022",
      role: "Speaker: Scalable full-stack JavaScript",
      href: "https://x.com/olanetsoft/status/1580091101293477888",
    },
    {
      event: "DevFest Lagos, Nairobi, Ilorin & OSCAFEST",
      year: "2022–26",
      role: "Speaker & workshop instructor",
    },
  ] satisfies readonly SpeakerStageItem[],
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
      by: "freeCodeCamp",
      title: "Named a Top Open Source Contributor four times (2021, 2022, 2023 & 2025)",
      kind: "Award",
      href: "https://www.freecodecamp.org/news/freecodecamp-top-open-source-contributors-2025/",
    },
    {
      by: "Open Source Community Africa",
      title: "OSCA Hero Award for open-source leadership and community contribution",
      kind: "Honour",
      href: "https://oscafrica.org/",
    },
    {
      by: "Developer DAO",
      title: "Member of the Developer DAO Editorial Guild",
      kind: "Honour",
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
