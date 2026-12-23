export type Recognition = {
  title: string;
  by: string;
  /** ISO 8601 (year, year-month or full date); used in structured data, not shown on the page. */
  date: string;
  href?: string;
  /** press, sponsored, interview (video) and podcast become subjectOf items in structured data; endorsement and award become awards. */
  kind: "press" | "sponsored" | "interview" | "podcast" | "endorsement" | "award";
  /** Set for sponsored or brand-press placements; surfaced as a disclosure. */
  note?: string;
  /** More context for /llms.txt and /llms-full.txt; not shown on the page. */
  detail?: string;
};

/** Independent press, honours and interviews, strongest first. The page shows no dates. */
export const recognition: Recognition[] = [
  {
    title:
      "Meet Idris Olubisi, the Nigerian Web3 pioneer building Africa’s next generation of tech talent",
    by: "Business Insider Africa",
    date: "2026-01-11",
    href: "https://africa.businessinsider.com/local/lifestyle/meet-idris-olubisi-the-nigerian-web3-pioneer-building-africas-next-generation-of-tech/w89mmn5",
    kind: "press",
  },
  {
    title: "The builder who teaches: inside the mind of the engineer shaping Africa’s Web3 future",
    by: "BusinessDay Weekender",
    date: "2025-11-29",
    href: "https://businessday.ng/bd-weekender/article/the-builder-who-teaches-inside-the-mind-of-the-engineer-shaping-africas-web3-future/",
    kind: "press",
  },
  {
    title: "Idris Olubisi is championing Web3 inclusion in Africa beyond limits",
    by: "Technext",
    date: "2025-11-27",
    href: "https://technext24.com/founders-spotlight/idris-olubisi-championing-web3-africa/",
    kind: "press",
  },
  {
    title: "UK Global Talent visa, endorsed for exceptional talent in digital technology",
    by: "Tech Nation / UK Home Office",
    date: "2024",
    kind: "endorsement",
  },
  {
    title: "Named a Top Contributor four times",
    by: "freeCodeCamp",
    date: "2025-11-25",
    href: "https://www.freecodecamp.org/news/freecodecamp-top-open-source-contributors-2025/",
    kind: "award",
    detail: "On freeCodeCamp’s top contributor lists for 2021, 2022, 2023 and 2025",
  },
  {
    title: "Nominated as a GitHub Star for open-source and community impact",
    by: "GitHub Stars",
    date: "2021-08",
    href: "https://x.com/olanetsoft/status/1431212394894827522",
    kind: "award",
  },
  {
    title: "Top 10 Writer and Top Reader awards (50,000+ active community)",
    by: "Hashnode",
    date: "2021-12",
    href: "https://blog.idrisolubisi.com/2021-in-review-the-good-the-bad-and-the-ugly",
    kind: "award",
  },
  {
    title: "OSCA Hero Award for open-source leadership and community contribution",
    by: "Open Source Community Africa",
    date: "2021",
    href: "https://oscafrica.org/",
    kind: "award",
  },
  {
    title: "Member of the Developer DAO Editorial Guild",
    by: "Developer DAO",
    date: "2023",
    kind: "endorsement",
  },
  {
    title: "Country Ambassador for global hackathons and developer programmes",
    by: "AngelHack",
    date: "2021",
    href: "https://blog.idrisolubisi.com/2021-in-review-the-good-the-bad-and-the-ugly",
    kind: "endorsement",
  },
  {
    title: "Interview: Web3 Afrika, empowering African Web3 builders",
    by: "Developer DAO / DevNTell",
    date: "2024-11-08",
    href: "https://www.youtube.com/watch?v=CS9BSzfiMLo",
    kind: "interview",
  },
  {
    title: "Open source leadership: what Web3 Afrika is teaching the world about collaboration",
    by: "Crest Africa",
    date: "2025-11-18",
    href: "https://crestafrica.com/open-source-leadership-what-web3-afrika-is-teaching-the-world-aboutcollaboration/",
    kind: "press",
  },
  {
    title: "Podcast: building communities and cross-chain dapps",
    by: "Building Onchain",
    date: "2024-06-24",
    href: "https://creators.spotify.com/pod/profile/paloma0842/episodes/Building-communities-and-cross-chain-dapps-wIdris-Olubisi-e2l7oq5",
    kind: "podcast",
  },
  {
    title: "How Idris Olubisi built a global career in Web3 from Nigeria",
    by: "Accrue",
    date: "2023",
    href: "https://blog.useaccrue.com/how-idris-olubisi-built-a-global-web3-career-from-nigeria",
    kind: "press",
  },
  {
    title: "Idris Olubisi’s journey from coding on a phone to building developer communities",
    by: "The Geek Circle",
    date: "2026-02-12",
    href: "https://thegeekcircle.com/idris-olubisi/",
    kind: "press",
  },
  {
    title:
      "“Web3 does not replace existing technologies but increases the range of solutions”: key takeaways from the Web3 Lagos Conference",
    by: "Technext",
    date: "2022-10-11",
    href: "https://technext24.com/crypto/key-takes-from-web3-lagos-conference/",
    kind: "press",
  },
];
