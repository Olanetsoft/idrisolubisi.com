import { site } from "./site";

export type SpeakerBio = {
  id: "short" | "intro" | "summary" | "full";
  label: string;
  usage: string;
  paragraphs: readonly string[];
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
    "Official speaker profile, copy-ready bios, high-resolution headshots, stage photos, topics, and organiser links for Idris Olubisi (@olanetsoft).",
  /** Exact title and one-liner from Idris's Speaker Profile document. */
  speakerTitle: "Developer Relations Engineer & Founder, Web3 Afrika",
  oneLiner:
    "Developer Relations Engineer and Founder of Web3 Afrika, scaling developer adoption across AI and Web3 infrastructure.",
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
        "Idris is an accomplished senior software and AI engineer and also technical writer with expertise in open source, AI, blockchain, software products, and serverless technologies.",
      ],
    },
    {
      id: "intro",
      label: "Event intro",
      usage: "MC stage introductions & event websites",
      paragraphs: [
        "Idris Olubisi is a software and AI engineer, technical writer, and developer relations engineer specialising in open source, blockchain and developer tooling and has led developer education and community programs for international technology companies. He speaks and runs workshops around the world, and his tutorials and talks have helped thousands of developers ship their first contributions.",
      ],
    },
    {
      id: "summary",
      label: "Summarised bio",
      usage: "Conference programmes & partner spotlights",
      paragraphs: [
        "Idris is an accomplished software and AI engineer, technical writer, and developer relations engineer with expertise in open source, blockchain, software products, and serverless technologies.",
        "As a Developer Relations Engineer, Idris brings industry knowledge and a passion for empowering fellow developers. With a proven track record of contributing to reputable publications and engaging with the developer community, Idris is highly sought-after as a developer relations engineer. He has led strategic initiatives and collaborations with influential teams and individuals, fostering valuable relationships.",
        "Idris founded Web3 Afrika, a community focused on onboarding and supporting web3 builders. Additionally, he previously served as the Backend Lead at SheCodeAfrica, a thriving coding community with a large and active membership. With a talent for gathering feedback, prioritizing feature requests, and aligning organizations with developer needs, Idris brings a unique perspective to his work.",
        "Idris is renowned for his captivating talks, workshops, and live coding demos, inspiring and educating professionals online and in person. His commitment to excellence, broad expertise, and profound impact on the developer ecosystem establish him as a visionary leader and influencer in software engineering.",
      ],
    },
    {
      id: "full",
      label: "Full bio",
      usage: "Keynote features, podcasts & press releases",
      paragraphs: [
        "As a Developer Relations Engineer, Idris combines extensive industry knowledge with a passion for inspiring and empowering fellow developers.",
        "Idris has garnered millions of views with a proven track record of contributing to reputable publications, including FreeCodeCamp, Section Engineering, Logrocket, Media Jams (Cloudinary), AppSmith, ImageKit, Aviyel, Hashnode Web3, Alchemy, Infura, and Moralis. His expertise and thought leadership have made him a highly sought-after developer relations engineer, fostering valuable relationships with key stakeholders, including developers, engineers, and product managers. Furthermore, Idris leads strategic initiatives and collaborations with influential teams and individuals.",
        "Idris actively engages with the developer community through meetups, boot camps, hackathons, lectures, online spaces, and training programs. He founded Web3 Afrika, a developer community dedicated to onboarding, supporting, and educating web3 builders. Additionally, he previously served as the Backend Lead at SheCodeAfrica, a thriving coding community with over 50,000 active female participants.",
        "He is recognized for his exceptional ability to aggregate feedback from the developer community, prioritize feature requests, and align internal organizations with developer partners' needs; Idris brings a unique perspective to his work. He has captivated audiences with his compelling talks, workshops, and live coding demos, both virtually and in person, inspiring and educating fellow professionals.",
        "Idris's commitment to excellence, broad expertise, and profound impact on the developer ecosystem set him apart as a visionary leader and influencer in software engineering.",
      ],
    },
  ] satisfies readonly SpeakerBio[],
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
    "AI agent systems & harnesses",
    "MCP & AI-agent developer tooling",
    "Zero-knowledge proofs & privacy",
    "Cross-chain & Web3 infrastructure",
    "Technical writing for developers",
    "Developer relations & community building",
  ],
} as const;
