import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CasePager } from "@/components/CasePager";
import { CaseToc } from "@/components/CaseToc";
import { midnightMcp } from "@/data/midnight-mcp";
import { site } from "@/data/site";

const { path, title, description, published } = midnightMcp;
const pageTitle = `${title} case study`;
const image = "/images/work/midnight-mcp-card.jpg";
const ogImage = `${path}/opengraph-image`;

const TOC_ITEMS = [
  { id: "mcp-problem", label: "The bottleneck" },
  { id: "mcp-how", label: "How it worked" },
  { id: "mcp-outcome", label: "What mattered" },
] as const;

export const metadata: Metadata = {
  title: pageTitle,
  description,
  alternates: { canonical: path },
  openGraph: {
    type: "article",
    url: `${site.url}${path}`,
    siteName: site.name,
    locale: "en_GB",
    title: pageTitle,
    description,
    publishedTime: published,
    images: [{ url: ogImage, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    site: `@${site.handle}`,
    creator: `@${site.handle}`,
    title: pageTitle,
    description,
    images: [ogImage],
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
  image: `${site.url}${ogImage}`,
  author: { "@id": `${site.url}/#person` },
  about: {
    "@type": "SoftwareApplication",
    name: title,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Cross-platform",
    url: midnightMcp.links.github,
    author: { "@id": `${site.url}/#person` },
  },
};

export default function MidnightMcpCaseStudy() {
  return (
    <article className="container case case-layout">
      <aside className="case-rail" aria-label="Case study overview">
        <Link className="back-link" href="/#work">
          Projects
        </Link>
        <dl className="case-rail-facts">
          {midnightMcp.facts.map((f) => (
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
          <p className="case-lede">{midnightMcp.lede}</p>
          <dl className="case-facts">
            {midnightMcp.facts.map((f) => (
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

        <figure className="case-figure">
          <Image
            src={image}
            alt="Architecture diagram of Midnight MCP server showing an AI agent calling search_docs on Cloudflare Vectorize and compile_compact on a hosted compiler gate"
            width={1280}
            height={800}
            priority
            sizes="(max-width: 1023px) calc(100vw - 32px), 800px"
          />
        </figure>

        <section className="case-section" aria-labelledby="mcp-problem">
          <h2 id="mcp-problem">The bottleneck</h2>
          <p>{midnightMcp.problem}</p>
        </section>

        <section className="case-section" aria-labelledby="mcp-how">
          <h2 id="mcp-how">How it worked</h2>
          <p>{midnightMcp.how}</p>
        </section>

        <section className="case-section" aria-labelledby="mcp-outcome">
          <h2 id="mcp-outcome">What mattered</h2>
          <p className="case-section-sub">Key design decisions behind the adoption.</p>
          <div className="case-points">
            {midnightMcp.points.map((pt) => (
              <div key={pt.title} className="case-point">
                <h3>{pt.title}</h3>
                <p>{pt.body}</p>
              </div>
            ))}
          </div>
        </section>

        <CasePager current="midnight-mcp" />
        <footer className="case-foot">
          <p className="case-ext-links">
            <a href={midnightMcp.links.github}>GitHub repository</a>
            <a href={midnightMcp.links.npm}>npm package</a>
            <a href={midnightMcp.links.article}>Dev.to write-up</a>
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
