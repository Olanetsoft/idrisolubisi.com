/**
 * Curated highlights from platforms without open personal RSS feeds (LinkedIn,
 * plus curated Instagram or X posts). Keeping these curated avoids brittle
 * scraping and eliminates any risk of account restrictions.
 *
 * When INSTAGRAM_ACCESS_TOKEN is configured for the official Meta Instagram
 * Graph API, buildFeedItems() automatically deduplicates by URL.
 */
export type CuratedSource = "linkedin" | "instagram" | "x";

export type FeedHighlight = {
  id: string;
  source: CuratedSource;
  title: string;
  summary?: string;
  url: string;
  /** ISO date YYYY-MM-DD for chronological sorting. */
  date: string;
  /** Optional local image under public/images/. */
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  meta?: string;
};

export const feedHighlights: readonly FeedHighlight[] = [
  {
    id: "ig-DhpkISJKI9s",
    source: "instagram",
    title: "Before you set your 2027 goals, watch this video",
    summary:
      'Last year, you missed one day and said: "I will start again on Monday." That Monday never came. This year, write these 5 lines first.',
    url: "https://www.instagram.com/olanetsoft/reel/DhpkISJKI9s/",
    date: "2027-01-01",
    image: "/images/feed/ig-DhpkISJKI9s.jpg",
    imageAlt: "Before you set your 2027 goals Instagram reel cover",
    meta: "Reel",
  },
  {
    id: "ig-DhnsxdZq2mU",
    source: "instagram",
    title: "My 2026, wrapped",
    summary: "2027, we go again. What was your biggest win this year? Small ones count too.",
    url: "https://www.instagram.com/olanetsoft/reel/DhnsxdZq2mU/",
    date: "2026-12-31",
    image: "/images/feed/ig-DhnsxdZq2mU.jpg",
    imageAlt: "My 2026 wrapped Instagram reel cover",
    meta: "Reel",
  },
  {
    id: "ig-DhcwQRAKdK3",
    source: "instagram",
    title: "Reintroducing myself for 2027",
    summary:
      "Compliments of the season. I see some new faces here. To all my new followers, welcome. I'm Idris. Let me reintroduce myself.",
    url: "https://www.instagram.com/olanetsoft/reel/DhcwQRAKdK3/",
    date: "2026-12-27",
    image: "/images/feed/ig-DhcwQRAKdK3.jpg",
    imageAlt: "Reintroducing myself Instagram reel cover",
    meta: "Reel",
  },
  {
    id: "ig-DhaLq5AOolN",
    source: "instagram",
    title: "$100M AI engineering fellowship: which non-profits accept Nigeria",
    summary:
      "Breaking down the 3 of 30 non-profits listing Nigeria (GiveDirectly, Clinton Health Access Initiative, Darsel), pay bands, and eligibility.",
    url: "https://www.instagram.com/olanetsoft/reel/DhaLq5AOolN/",
    date: "2026-12-26",
    image: "/images/feed/ig-DhaLq5AOolN.jpg",
    imageAlt: "$100M AI engineering fellowship Instagram reel cover",
    meta: "Reel",
  },
  {
    id: "ig-DhVTVbpCgrc",
    source: "instagram",
    title: "Paid to train AI, from Nigeria: who accepts you and who doesn't",
    summary:
      "A December 2026 breakdown of paid AI training platforms open to Nigerian builders, plus the part the adverts leave out.",
    url: "https://www.instagram.com/olanetsoft/p/DhVTVbpCgrc/",
    date: "2026-12-24",
    image: "/images/feed/ig-DhVTVbpCgrc.jpg",
    imageAlt: "Paid to train AI from Nigeria Instagram carousel cover",
    imagePosition: "50% 42%",
    meta: "Post",
  },
  {
    id: "ig-DhDHZrvu1Iz",
    source: "instagram",
    title: "The Ogun Digital Summit, year seven",
    summary:
      "Most tech events in Nigeria happen in Lagos. This one does not. The builders in that room do not lack ideas; they lack access.",
    url: "https://www.instagram.com/olanetsoft/reel/DhDHZrvu1Iz/",
    date: "2026-12-17",
    image: "/images/feed/ig-DhDHZrvu1Iz.jpg",
    imageAlt: "The Ogun Digital Summit year seven Instagram reel cover",
    meta: "Reel",
  },
  {
    id: "li-zurich-2026",
    source: "linkedin",
    title: "Guest lecture at the University of Zurich International Summer School",
    summary:
      "Taught 'How a public blockchain keeps secrets, with Midnight' as part of the Deep Dive into Blockchain 2026 programme in Zurich.",
    url: "https://www.linkedin.com/posts/idris-olubisi_midnight-zeroknowledge-blockchain-activity-7483847149529624576-rScf",
    date: "2026-07-17",
    meta: "Zurich",
  },
  {
    id: "li-imperial-2025",
    source: "linkedin",
    title: "Zero-knowledge privacy workshop at Imperial College London",
    summary:
      "Ran a hands-on workshop for 400+ builders at the UK AI Agent Hack with Imperial Blockchain and AI Groups.",
    url: "https://www.linkedin.com/posts/idris-olubisi_flew-to-london-gave-a-workshop-at-imperial-activity-7405279282857529344-tn2N",
    date: "2025-12-12",
    image: "/images/talks/imperial-college-workshop.jpg",
    imageAlt: "Idris Olubisi leading a workshop at Imperial College London",
    meta: "London",
  },
];
