import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Page not found",
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <section className="container not-found">
      <h1>That page has moved on, like most of my old Heroku demos.</h1>
      <p className="intro">
        The link you followed does not exist on this site any more. The blog lives at{" "}
        <a href={site.links.blog} translate="no">
          blog.idrisolubisi.com
        </a>
        ; everything else is on the home page.
      </p>
      <div className="not-found-actions">
        <Link className="btn btn--primary" href="/">
          Back to home
        </Link>
        <nav className="not-found-links" aria-label="Popular pages">
          <Link href="/#work">Projects</Link>
          <Link href="/#talks">Talks</Link>
          <Link href="/tools/ai-readiness">AI readiness check</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
      </div>
    </section>
  );
}
