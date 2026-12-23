import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CaseToc } from "@/components/CaseToc";
import { CopyButton } from "@/components/CopyCommand";
import { VideoRow } from "@/components/ListRows";
import { SpeakerBioTabs, SpeakerPrintButton } from "@/components/SpeakerBioTabs";
import { VideoDialog } from "@/components/VideoDialog";
import { site } from "@/data/site";
import { countWords, speaker } from "@/data/speaker";
import { KIND, eventName, stagePhotos, talkCity, talks } from "@/data/talks";
import { featuredVideos } from "@/data/videos";

const TOC_ITEMS = [
  { id: "speaker-bios", label: "Bios" },
  { id: "speaker-media", label: "Headshots & photos" },
  { id: "speaker-talks", label: "Topics & abstracts" },
  { id: "speaker-links", label: "Links & handles" },
  { id: "speaker-contact", label: "Organiser contact" },
] as const;

const SELECTED_EVENTS = new Set([
  "Blockfest Africa 2025",
  "University of Zurich International Summer School",
  "Blockfest Africa 2026",
  "ETH Enugu 2025",
  "Osmocon",
  "DevFest Lagos 2023",
]);

const selectedTalks = talks.filter((t) => SELECTED_EVENTS.has(t.event));
const sampleVideos = speaker.sampleVideoIds
  .map((id) => featuredVideos.find((video) => video.id === id))
  .filter((video): video is (typeof featuredVideos)[number] => Boolean(video));

export const metadata: Metadata = {
  title: speaker.pageTitle,
  description: speaker.description,
  alternates: { canonical: speaker.path },
  openGraph: {
    type: "profile",
    url: speaker.url,
    siteName: site.name,
    locale: "en_GB",
    title: `${speaker.pageTitle} · ${site.name}`,
    description: speaker.description,
    images: [{ url: "/speaker/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    site: `@${site.handle}`,
    creator: `@${site.handle}`,
    title: `${speaker.pageTitle} · ${site.name}`,
    description: speaker.description,
    images: ["/speaker/opengraph-image"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: `${speaker.pageTitle} · ${site.name}`,
  description: speaker.description,
  url: speaker.url,
  mainEntity: {
    "@id": `${site.url}/#person`,
  },
};

export default function SpeakerProfilePage() {
  const oneLinerWords = countWords([speaker.oneLiner]);

  return (
    <article className="container case case-layout speaker-page">
      <aside className="case-rail" aria-label="Speaker profile overview">
        <Link className="back-link" href="/#talks">
          Talks &amp; workshops
        </Link>
        <dl className="case-rail-facts">
          {speaker.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
        <div className="speaker-rail-actions">
          <div className="speaker-rail-share">
            <span className="speaker-rail-label">Shareable URL</span>
            <CopyButton value={speaker.url} label="Copy speaker profile URL" />
          </div>
          <p className="speaker-rail-url" translate="no">
            idrisolubisi.com/speaker
          </p>
          <div className="speaker-rail-print">
            <SpeakerPrintButton className="speaker-rail-btn" />
          </div>
        </div>
        <CaseToc items={TOC_ITEMS} />
      </aside>

      <div className="case-main">
        <Link className="back-link case-mobile-back" href="/#talks">
          Talks &amp; workshops
        </Link>

        <header className="case-head">
          <p className="case-kicker">Speaker profile &amp; press kit</p>
          <h1>{site.name}</h1>
          <p className="case-lede">{speaker.oneLiner}</p>

          <div className="speaker-head-actions">
            <a className="btn btn--primary" href={speaker.headshotDriveUrl}>
              <span>Download headshot</span>
              <span className="btn-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
            <CopyButton
              value={speaker.url}
              label="Copy speaker profile URL"
              text="Copy page link"
              className="btn btn--secondary speaker-btn-action"
            />
            <SpeakerPrintButton className="btn btn--secondary speaker-btn-action speaker-mobile-print" />
          </div>

          <dl className="case-facts">
            {speaker.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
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

        <section className="case-section" aria-labelledby="speaker-bios">
          <h2 id="speaker-bios">Bios &amp; title</h2>
          <p className="case-section-sub">
            Ready to copy directly into event sites, CFP submissions, MC scripts, and press notes.
          </p>

          <div className="speaker-quick-grid">
            <div className="speaker-card speaker-quick-card">
              <div className="speaker-card-head">
                <div className="speaker-card-title-group">
                  <p className="speaker-card-kicker">Speaker title</p>
                </div>
                <CopyButton value={speaker.speakerTitle} label="Copy speaker title" />
              </div>
              <p className="speaker-quick-value">{speaker.speakerTitle}</p>
            </div>

            <div className="speaker-card speaker-quick-card">
              <div className="speaker-card-head">
                <div className="speaker-card-title-group">
                  <p className="speaker-card-kicker">One-liner · {oneLinerWords} words</p>
                </div>
                <CopyButton value={speaker.oneLiner} label="Copy one-liner bio" />
              </div>
              <p className="speaker-quick-value">{speaker.oneLiner}</p>
            </div>
          </div>

          <SpeakerBioTabs bios={speaker.bios} />
        </section>

        <section className="case-section" aria-labelledby="speaker-media">
          <h2 id="speaker-media">Headshots &amp; stage photos</h2>
          <p className="case-section-sub">
            Cleared for conference banners, schedules, social announcements, and press articles.
          </p>

          <div className="speaker-card speaker-headshot-card">
            <div className="speaker-headshot-frame">
              <Image
                src="/images/idris-portrait.jpg"
                alt="Official portrait headshot of Idris Olubisi"
                width={640}
                height={640}
                priority
                sizes="(max-width: 759px) 160px, 200px"
              />
            </div>
            <div className="speaker-headshot-body">
              <p className="speaker-card-kicker">Primary headshot</p>
              <h3>Official studio portrait</h3>
              <p>
                High-resolution original ({speaker.headshotFileName}) on Google Drive for print and
                stage screens, plus a web-ready JPG and the full press gallery.
              </p>
              <div className="speaker-headshot-links">
                <a className="btn btn--secondary" href={speaker.headshotDriveUrl}>
                  <span>{speaker.headshotFileName} (Full-res)</span>
                  <span className="btn-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
                <a
                  className="speaker-text-link"
                  href="/images/idris-portrait.jpg"
                  download="Idris-Olubisi-Headshot.jpg"
                >
                  Download web JPG ↓
                </a>
                <a className="speaker-text-link" href={speaker.headshotGalleryUrl}>
                  Full headshot gallery ↗
                </a>
              </div>
            </div>
          </div>

          <div className="speaker-stage-grid">
            {stagePhotos.map((photo) => {
              const filename = photo.src.split("/").pop() ?? "idris-stage.jpg";
              return (
                <figure key={photo.src} className="speaker-stage-card">
                  <div className="speaker-stage-media">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      sizes="(max-width: 759px) calc(100vw - 32px), 260px"
                      style={photo.position ? { objectPosition: photo.position } : undefined}
                    />
                  </div>
                  <figcaption className="speaker-stage-cap">
                    <span>{photo.tag}</span>
                    <a href={photo.src} download={`idris-olubisi-${filename}`}>
                      JPG ↓
                    </a>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>

        <section className="case-section" aria-labelledby="speaker-talks">
          <h2 id="speaker-talks">Topics, ready-to-book talks &amp; clips</h2>
          <p className="case-section-sub">
            Available for keynotes, technical talks, live-coding workshops, panels, and university
            guest lectures.
          </p>

          <ul className="speaker-topics" aria-label="Speaking topics">
            {speaker.topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>

          <h3 className="speaker-subhead">Ready-to-deliver sessions</h3>
          <div className="speaker-sessions-grid">
            {speaker.sessions.map((session) => (
              <div key={session.title} className="speaker-card speaker-session-card">
                <div className="speaker-card-head">
                  <div className="speaker-card-title-group">
                    <p className="speaker-card-kicker">{session.format}</p>
                    <h4 className="speaker-session-title">{session.title}</h4>
                  </div>
                  <CopyButton
                    value={`${session.title}\n\n${session.abstract}`}
                    label={`Copy abstract for ${session.title}`}
                  />
                </div>
                <p className="speaker-session-abstract">{session.abstract}</p>
                <p className="speaker-session-audience">Audience: {session.audience}</p>
              </div>
            ))}
          </div>

          {sampleVideos.length > 0 && (
            <div className="speaker-clips">
              <div className="speaker-clips-head">
                <h3 className="speaker-subhead">Speaking clips (organiser preview)</h3>
                <p className="speaker-clips-note">
                  Two quick recordings to preview delivery style before booking.
                </p>
              </div>
              <VideoDialog />
              <ul className="videos speaker-videos">
                {sampleVideos.map((video) => (
                  <VideoRow key={video.id} video={video} eager />
                ))}
              </ul>
            </div>
          )}

          <h3 className="speaker-subhead">Selected past appearances</h3>
          <ul className="row-list speaker-talk-list">
            {selectedTalks.map((talk) => {
              const city = talkCity(talk);
              const meta = [KIND[talk.kind], city].filter(Boolean).join(" · ");
              return (
                <li key={`${talk.event}-${talk.year}`} className="speaker-talk-row">
                  <span className="speaker-talk-year">{talk.year}</span>
                  <div className="speaker-talk-main">
                    <p className="speaker-talk-event">
                      {talk.href ? (
                        <a href={talk.href}>
                          {eventName(talk)}
                          <span aria-hidden="true"> ↗</span>
                        </a>
                      ) : (
                        eventName(talk)
                      )}
                    </p>
                    {talk.title && <p className="speaker-talk-title">{talk.title}</p>}
                  </div>
                  <span className="speaker-talk-kind">{meta}</span>
                </li>
              );
            })}
          </ul>

          <p className="more-link more-links speaker-talk-more">
            <Link href="/#talks">Full talks archive</Link>
            <a href={site.links.youtubeChannel}>YouTube (@olanetsoft) ↗</a>
            <a href={site.links.youtube}>Talks playlist ↗</a>
            <a href={site.links.sessionize}>Sessionize ↗</a>
          </p>
        </section>

        <section className="case-section" aria-labelledby="speaker-links">
          <h2 id="speaker-links">Links &amp; handles</h2>
          <p className="case-section-sub">
            Official profiles and reference links with one-click URL copy for event forms.
          </p>

          <ul className="speaker-links-grid">
            {speaker.links.map((item) => (
              <li key={item.category} className="speaker-link-card">
                <div className="speaker-link-info">
                  <span className="speaker-link-cat">{item.category}</span>
                  <a href={item.href} rel="me" className="speaker-link-url">
                    <span>{item.display}</span>
                    <span aria-hidden="true"> ↗</span>
                  </a>
                </div>
                <CopyButton value={item.href} label={`Copy ${item.category} URL`} />
              </li>
            ))}
          </ul>
        </section>

        <section className="case-section" aria-labelledby="speaker-contact">
          <h2 id="speaker-contact">Organiser contact &amp; logistics</h2>
          <p className="case-section-sub">
            For speaking invitations, event logistics, and backstage speaker groups.
          </p>

          <dl className="speaker-logistics-grid">
            {speaker.logistics.map((item) => (
              <div key={item.label} className="speaker-logistics-item">
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>

          <div className="speaker-card speaker-contact-card">
            <div className="speaker-contact-primary">
              <p>
                Inviting Idris to speak, run a workshop, or join a panel? Send event details through
                the contact form or book a quick call directly.
              </p>
              <div className="speaker-contact-ctas">
                <Link className="btn btn--primary" href="/#contact-form">
                  <span>Send an invite</span>
                  <span className="btn-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
                <a className="btn btn--secondary" href={site.bookingUrl}>
                  <span>Book a 30-min call</span>
                  <span className="btn-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </div>
            </div>

            <div className="speaker-contact-handles">
              <p className="speaker-card-kicker">Direct handles (organiser coordination)</p>
              <ul className="speaker-handle-list">
                {speaker.organiserHandles.map((item) => (
                  <li key={item.platform} className="speaker-handle-row">
                    <div>
                      <span className="speaker-handle-platform">{item.platform}</span>
                      {item.href ? (
                        <a href={item.href} className="speaker-handle-value">
                          {item.handle} ↗
                        </a>
                      ) : (
                        <span className="speaker-handle-value" translate="no">
                          {item.handle}
                        </span>
                      )}
                    </div>
                    <CopyButton value={item.copyValue} label={`Copy ${item.platform} handle`} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <footer className="case-foot">
          <p className="case-ext-links">
            <Link href="/#talks">Talks &amp; workshops</Link>
            <a href={site.links.youtubeChannel}>YouTube</a>
            <a href={site.resumeUrl}>CV (PDF)</a>
            <a href={site.links.sessionize}>Sessionize</a>
            <a href={speaker.headshotGalleryUrl}>Headshot gallery</a>
          </p>
          <div className="case-foot-actions">
            <p className="more-link">
              <Link href="/">Back to portfolio</Link>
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
