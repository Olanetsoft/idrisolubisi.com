import { site } from "@/data/site";
import { Bloom } from "./Bloom";
import { BrandWordmark } from "./BrandMark";
import { LondonClock } from "./LondonClock";

const SECTIONS = [
  { href: "/#work", label: "Projects" },
  { href: "/#talks", label: "Talks" },
  { href: "/#experience", label: "Experience" },
  { href: "/#writing", label: "Writing" },
  { href: "/#recognition", label: "Recognition" },
  { href: "/#contact", label: "Contact" },
];

/** A short sitemap, his handles on pages without the Contact box, and when the site was last built. */
export function SiteFooter() {
  const now = new Date();
  const updated = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric" }).format(now);
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-brand">
          <a href="#top" className="footer-wordmark-link" aria-label={site.name}>
            <BrandWordmark className="footer-wordmark" />
          </a>
          <p className="footer-tagline">{site.tagline}</p>
        </div>
        <div className="footer-grid">
          <nav className="footer-nav" aria-label="Footer">
            {SECTIONS.map((s) => (
              <a key={s.href} href={s.href}>
                {s.label}
              </a>
            ))}
            <a href={site.resumeUrl}>CV (PDF)</a>
          </nav>
          <p className="footer-handles" translate="no">
            <a href={site.links.github} rel="me">
              github.com/Olanetsoft
            </a>
            <a href={site.links.x} rel="me">
              x.com/olanetsoft
            </a>
            <a href={site.links.blog} rel="me">
              blog.idrisolubisi.com
            </a>
          </p>
        </div>
        <div className="footer-meta">
          <p className="footer-copy">
            <span>
              <Bloom />© {now.getFullYear()} <span translate="no">{site.name}</span>
            </span>
            <span className="footer-origin">
              Built in London, rooted in Lagos
              <LondonClock prefix=" · " />
            </span>
            <span>Last updated {updated}</span>
            <a href="/llms.txt" translate="no">
              llms.txt
            </a>
            <a href="/llms-full.txt" translate="no">
              llms-full.txt
            </a>
            <a href={site.links.source}>Site source</a>
          </p>
          <p>
            <a href="#top">Back to top</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
