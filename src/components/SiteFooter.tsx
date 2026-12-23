import Link from "next/link";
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

/** Brand identity, tidy grouped navigation, and a minimal bottom sign-off. */
export function SiteFooter() {
  const now = new Date();
  const updated = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric" }).format(now);
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-identity">
            <a href="#top" className="footer-wordmark-link" aria-label={site.name}>
              <BrandWordmark className="footer-wordmark" />
            </a>
            <p className="footer-tagline">{site.role}</p>
            <p className="footer-origin">
              <span>Built in London, rooted in Lagos</span>
              <span aria-hidden="true">·</span>
              <LondonClock />
            </p>
          </div>

          <div className="footer-columns">
            <nav className="footer-col" aria-label="Footer">
              <p className="footer-heading">Navigate</p>
              <div className="footer-nav">
                {SECTIONS.map((s) => (
                  <a key={s.href} href={s.href}>
                    {s.label}
                  </a>
                ))}
              </div>
            </nav>

            <div className="footer-col">
              <p className="footer-heading">Resources</p>
              <div className="footer-links">
                <Link href="/speaker">Speaker profile</Link>
                <a href={site.resumeUrl}>CV (PDF)</a>
                <a href="/llms.txt" translate="no">
                  llms.txt
                </a>
                <a href="/llms-full.txt" translate="no">
                  llms-full.txt
                </a>
                <a href={site.links.source}>Site source</a>
              </div>
            </div>

            <div className="footer-col footer-col--handles">
              <p className="footer-heading">Elsewhere</p>
              <div className="footer-handles" translate="no">
                <a href={site.links.github} rel="me">
                  GitHub
                </a>
                <a href={site.links.x} rel="me">
                  X
                </a>
                <a href={site.links.blog} rel="me">
                  Blog
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-meta">
          <p className="footer-copy">
            <span>
              <Bloom />© {now.getFullYear()} <span translate="no">{site.name}</span>
            </span>
            <span className="footer-updated">Updated {updated}</span>
          </p>
          <p className="footer-top-link">
            <a href="#top">Back to top ↑</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
