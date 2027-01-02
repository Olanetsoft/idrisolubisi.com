import type { Metadata } from "next";
import Link from "next/link";
import { FeedTimeline } from "@/components/FeedTimeline";
import { VideoDialog } from "@/components/VideoDialog";
import { site } from "@/data/site";
import { buildFeedItems, formatFeedDate, latestFeedSyncDate } from "@/lib/feed";

const path = "/feed";
const pageTitle = "Feed";
const description =
  "Latest videos, technical articles, open-source updates, and highlights from Idris Olubisi across YouTube, GitHub, LinkedIn, and Instagram.";
const ogImage = `${path}/opengraph-image`;

export const metadata: Metadata = {
  title: pageTitle,
  description,
  alternates: { canonical: path },
  openGraph: {
    type: "website",
    url: `${site.url}${path}`,
    siteName: site.name,
    locale: "en_GB",
    title: `${pageTitle} | ${site.name}`,
    description,
    images: [{ url: ogImage, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    site: `@${site.handle}`,
    creator: `@${site.handle}`,
    title: `${pageTitle} | ${site.name}`,
    description,
    images: [ogImage],
  },
};

export default function FeedPage() {
  const items = buildFeedItems();
  const synced = latestFeedSyncDate();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${pageTitle} | ${site.name}`,
    description,
    url: `${site.url}${path}`,
    inLanguage: "en-GB",
    author: { "@id": `${site.url}/#person` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.slice(0, 12).map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: item.title,
        url: item.url,
      })),
    },
  };

  return (
    <article className="container case feed-page">
      <Link className="back-link" href="/">
        Home
      </Link>

      <header className="case-head feed-head">
        <p className="case-kicker">Socials and updates</p>
        <h1>Feed</h1>
        <p className="case-lede">
          Latest videos, technical writing, open-source projects, and selected highlights across
          platforms. Refreshed weekly from official feeds.
        </p>

        <div className="feed-profiles" aria-label="Follow on other platforms">
          <a href={site.links.youtubeChannel} target="_blank" rel="noopener noreferrer">
            YouTube ↗
          </a>
          <a href={site.links.instagram} target="_blank" rel="noopener noreferrer">
            Instagram ↗
          </a>
          <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
          <a href={site.links.blog} target="_blank" rel="noopener noreferrer">
            Blog ↗
          </a>
          <a href={site.links.github} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
          <a href={site.links.x} target="_blank" rel="noopener noreferrer">
            X ↗
          </a>
        </div>
      </header>

      <VideoDialog />
      <FeedTimeline items={items} />

      <footer className="case-foot">
        <p>
          {synced
            ? `Last synced ${formatFeedDate(synced)} from official public feeds.`
            : "Pulled from official public feeds."}
        </p>
        <div className="case-foot-actions">
          <Link className="btn btn--primary" href="/#contact-form">
            <span>Send message</span>
            <span className="btn-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <p className="more-link">
            <Link href="/">Back to portfolio</Link>
          </p>
        </div>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </article>
  );
}
