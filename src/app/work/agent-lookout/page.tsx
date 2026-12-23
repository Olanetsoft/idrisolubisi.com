import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CasePager } from "@/components/CasePager";
import { CaseToc } from "@/components/CaseToc";
import { agentLookout } from "@/data/agent-lookout";
import { site } from "@/data/site";

const { path, title, description, published } = agentLookout;
const pageTitle = `${title} case study`;
const image = "/images/work/agent-lookout.jpg";
const ogImage = `${path}/opengraph-image`;

const TOC_ITEMS = [
  { id: "lookout-problem", label: "The bottleneck" },
  { id: "lookout-how", label: "How it works" },
  { id: "lookout-design", label: "Key decisions" },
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
    operatingSystem: "macOS, Linux, Windows",
    url: agentLookout.links.site,
    author: { "@id": `${site.url}/#person` },
  },
};

export default function AgentLookoutCaseStudy() {
  return (
    <article className="container case case-layout">
      <aside className="case-rail" aria-label="Case study overview">
        <Link className="back-link" href="/#work">
          Projects
        </Link>
        <dl className="case-rail-facts">
          {agentLookout.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>
                {f.href ? (
                  <a href={f.href}>
                    {f.value}
                    <span aria-hidden="true"> ↗</span>
                  </a>
                ) : (
                  f.value
                )}
              </dd>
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
          <p className="case-lede">{agentLookout.lede}</p>
          <dl className="case-facts">
            {agentLookout.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>
                  {f.href ? (
                    <a href={f.href}>
                      {f.value}
                      <span aria-hidden="true"> ↗</span>
                    </a>
                  ) : (
                    f.value
                  )}
                </dd>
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
            alt="Agent Lookout local dashboard showing active and waiting Claude Code and Codex sessions on one screen"
            width={1280}
            height={800}
            priority
            sizes="(max-width: 1023px) calc(100vw - 32px), 800px"
          />
        </figure>

        <section className="case-section" aria-labelledby="lookout-problem">
          <h2 id="lookout-problem">The bottleneck</h2>
          <p>{agentLookout.problem}</p>
        </section>

        <section className="case-section" aria-labelledby="lookout-how">
          <h2 id="lookout-how">How it works</h2>
          <p>{agentLookout.how}</p>
        </section>

        <section className="case-section" aria-labelledby="lookout-design">
          <h2 id="lookout-design">Key decisions</h2>
          <p className="case-section-sub">Built for fast, local, multi-agent workflows.</p>
          <div className="case-points">
            {agentLookout.points.map((pt) => (
              <div key={pt.title} className="case-point">
                <h3>{pt.title}</h3>
                <p>{pt.body}</p>
              </div>
            ))}
          </div>
        </section>

        <CasePager current="agent-lookout" />
        <footer className="case-foot">
          <p className="case-ext-links">
            <a href={agentLookout.links.site}>Live site</a>
            <a href={agentLookout.links.github}>GitHub repository</a>
            <a href={agentLookout.links.npm}>npm package</a>
            <a href={agentLookout.links.npmStats}>npm download stats</a>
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
