import type { Metadata } from "next";
import Link from "next/link";
import { CasePager } from "@/components/CasePager";
import { CaseToc } from "@/components/CaseToc";
import { TradeFlow } from "@/components/TradeFlow";
import { site } from "@/data/site";
import { swoopagent } from "@/data/swoopagent";

const TOC_ITEMS = [
  { id: "case-what", label: "What it did" },
  { id: "case-how", label: "How a trade moved" },
  { id: "case-hard", label: "The hard parts" },
] as const;

const { path, title, description, published } = swoopagent;
const pageTitle = `${title} case study`;
const image = "/images/work/swoopagent-card.jpg";

export const metadata: Metadata = {
  title: pageTitle,
  description,
  alternates: { canonical: path },
  // A page's openGraph and twitter replace the root ones whole, so the shared
  // fields are repeated here; without twitter, X would show the homepage's.
  openGraph: {
    type: "article",
    url: `${site.url}${path}`,
    siteName: site.name,
    locale: "en_GB",
    title: pageTitle,
    description,
    publishedTime: published,
    images: [{ url: image, width: 1280, height: 800 }],
  },
  twitter: {
    card: "summary_large_image",
    site: `@${site.handle}`,
    creator: `@${site.handle}`,
    title: pageTitle,
    description,
    images: [image],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: pageTitle,
  description,
  datePublished: published,
  url: `${site.url}${path}`,
  mainEntityOfPage: `${site.url}${path}`,
  image: `${site.url}${image}`,
  author: { "@id": `${site.url}/#person` },
  about: {
    "@type": "SoftwareApplication",
    name: title,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web",
    author: { "@id": `${site.url}/#person` },
  },
};

/** The one case study: what SwoopAgent did, how a trade moved, and the hard parts. */
export default function SwoopAgentCaseStudy() {
  return (
    <article className="container case case-layout">
      <aside className="case-rail" aria-label="Case study overview">
        <Link className="back-link" href="/#work">
          Projects
        </Link>
        <dl className="case-rail-facts">
          {swoopagent.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
        <CaseToc items={TOC_ITEMS} />
      </aside>
      <div className="case-main">
        <Link className="back-link case-mobile-back" href="/#work">
          Projects
        </Link>
        <header className="case-head">
          <p className="case-kicker">Case study</p>
          <h1>{title}</h1>
          <p className="case-lede">{swoopagent.lede}</p>
          <dl className="case-facts">
            {swoopagent.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <nav className="case-jump" aria-label="Jump to section">
            {TOC_ITEMS.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>
        </header>
        <section className="case-section" aria-labelledby="case-what">
          <h2 id="case-what">What it did</h2>
          <p>{swoopagent.what}</p>
        </section>
        <section className="case-section" aria-labelledby="case-how">
          <h2 id="case-how">How a trade moved</h2>
          <p>{swoopagent.how}</p>
          <TradeFlow />
        </section>
        <section className="case-section" aria-labelledby="case-hard">
          <h2 id="case-hard">The hard parts</h2>
          <p className="case-section-sub">Production edge cases solved in code.</p>
          <div className="case-points">
            {swoopagent.hard.map((h) => (
              <div key={h.title} className="case-point">
                <h3>{h.title}</h3>
                <p>{h.body}</p>
              </div>
            ))}
          </div>
        </section>
        <CasePager current="swoopagent" />
        <footer className="case-foot">
          <p>
            Close to 100 users traded real funds; paused since February 2026. The repo is private.
          </p>
          <div className="case-foot-actions">
            <Link className="btn btn--primary" href="/#contact-form">
              <span>Send a message</span>
              <span className="btn-arrow" aria-hidden="true">
                →
              </span>
            </Link>
            <p className="more-link">
              <Link href="/#work">All projects</Link>
            </p>
          </div>
        </footer>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </article>
  );
}
