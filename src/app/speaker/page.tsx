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
  { id: "speaker-overview", label: "At a glance" },
  { id: "speaker-bios", label: "Biography" },
  { id: "speaker-talks", label: "Speaking themes" },
  { id: "speaker-media", label: "Headshots & photos" },
  { id: "speaker-press", label: "Press & honours" },
  { id: "speaker-contact", label: "Book & contact" },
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

const QUICK_SOCIALS = [
  { label: "LinkedIn", href: site.links.linkedin },
  { label: "X", href: site.links.x },
  { label: "GitHub", href: site.links.github },
  { label: "YouTube", href: site.links.youtubeChannel },
  { label: "Sessionize", href: site.links.sessionize },
  { label: "Blog", href: site.links.blog },
] as const;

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
          <p className="case-lede">{speaker.intro}</p>

          <div className="speaker-head-actions">
            <a className="btn btn--primary" href="#speaker-contact">
              <span>Book to speak</span>
              <span className="btn-arrow" aria-hidden="true">
                ↓
              </span>
            </a>
            <a className="btn btn--secondary" href="#speaker-bios">
              <span>Bios</span>
            </a>
            <a className="btn btn--secondary" href="#speaker-media">
              <span>Headshots</span>
            </a>
            <CopyButton
              value={speaker.url}
              label="Copy speaker profile URL"
              text="Copy link"
              className="btn btn--secondary speaker-btn-action"
            />
            <SpeakerPrintButton className="btn btn--secondary speaker-btn-action speaker-mobile-print" />
          </div>

          <dl className="speaker-metrics" aria-label="Impact highlights">
            {speaker.metrics.map((metric) => (
              <div key={metric.label} className="speaker-metric">
                <dt>{metric.value}</dt>
                <dd>{metric.label}</dd>
              </div>
            ))}
          </dl>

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

        <section className="case-section" aria-labelledby="speaker-overview">
          <h2 id="speaker-overview" className="sr-only">
            At a glance &amp; quick links
          </h2>
          <div className="speaker-overview-grid">
            <div className="speaker-card speaker-glance-card">
              <p className="speaker-card-kicker">At a glance</p>
              <ul className="speaker-glance-list">
                {speaker.atAGlance.map((item) => (
                  <li key={item.text}>
                    {item.href ? (
                      <a href={item.href}>
                        {item.text}
                        <span aria-hidden="true"> ↗</span>
                      </a>
                    ) : (
                      item.text
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="speaker-card speaker-socials-card">
              <p className="speaker-card-kicker">Bookings &amp; press</p>
              <p className="speaker-socials-lead">
                Direct speaking requests, panel invitations, and media enquiries.
              </p>
              <div className="speaker-socials-ctas">
                <Link className="btn btn--primary" href="/#contact-form">
                  <span>Send an invite</span>
                  <span className="btn-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
                <a className="btn btn--secondary" href={site.bookingUrl}>
                  <span>30-min call</span>
                  <span className="btn-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </div>
              <div className="speaker-socials-group">
                <p className="speaker-card-kicker">Follow &amp; tag</p>
                <div className="speaker-social-pills">
                  {QUICK_SOCIALS.map((social) => (
                    <a key={social.label} href={social.href} rel="me">
                      {social.label}
                      <span aria-hidden="true"> ↗</span>
                    </a>
                  ))}
                  <a href="#speaker-links">All links ↓</a>
                </div>
                <p className="speaker-handle-note">
                  Handle on all platforms: <strong translate="no">@{site.handle}</strong>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="case-section" aria-labelledby="speaker-bios">
          <h2 id="speaker-bios">Biography</h2>
          <p className="case-section-sub">
            From a one-line speaker banner to a full press profile and a ready-to-read MC stage
            introduction.
          </p>

          <div className="speaker-quick-grid">
            <div className="speaker-card speaker-quick-card">
              <div className="speaker-card-head">
                <div className="speaker-card-title-group">
                  <span className="speaker-bio-badge">SPEAKER TITLE</span>
                </div>
                <CopyButton value={speaker.speakerTitle} label="Copy speaker title" />
              </div>
              <p className="speaker-quick-value">{speaker.speakerTitle}</p>
            </div>

            <div className="speaker-card speaker-quick-card">
              <div className="speaker-card-head">
                <div className="speaker-card-title-group">
                  <span className="speaker-bio-badge">TAGLINE · {oneLinerWords}W</span>
                </div>
                <CopyButton value={speaker.oneLiner} label="Copy tagline bio" />
              </div>
              <p className="speaker-quick-value">{speaker.oneLiner}</p>
            </div>
          </div>

          <SpeakerBioTabs bios={speaker.bios} />
        </section>

        <section className="case-section" aria-labelledby="speaker-talks">
          <h2 id="speaker-talks">Speaking themes &amp; sessions</h2>
          <p className="case-section-sub">
            Every talk and workshop is tailored to your audience, technical depth, and event goals.
          </p>

          <div className="speaker-themes-grid">
            {speaker.themes.map((theme) => (
              <div key={theme.num} className="speaker-card speaker-theme-card">
                <div className="speaker-card-head">
                  <div className="speaker-card-title-group">
                    <p className="speaker-theme-kicker">
                      <span className="speaker-theme-num">{theme.num}</span>
                      <span>{theme.format}</span>
                    </p>
                    <h3 className="speaker-theme-title">{theme.title}</h3>
                  </div>
                  <CopyButton
                    value={`${theme.title}\n\n${theme.thesis}\n\nSample titles:\n- ${theme.sampleTitles.join("\n- ")}`}
                    label={`Copy abstract for ${theme.title}`}
                  />
                </div>
                <p className="speaker-session-abstract">{theme.thesis}</p>
                <div className="speaker-sample-talks">
                  <p className="speaker-sample-label">Sample session titles</p>
                  <ul>
                    {theme.sampleTitles.map((sample) => (
                      <li key={sample}>{sample}</li>
                    ))}
                  </ul>
                </div>
                <p className="speaker-session-audience">Ideal for: {theme.idealFor}</p>
              </div>
            ))}
          </div>

          <h3 className="speaker-subhead">What your audience walks away with</h3>
          <div className="speaker-takeaways-grid">
            {speaker.takeaways.map((item) => (
              <div key={item.title} className="speaker-takeaway-card">
                <h4>{item.title}</h4>
                <p>{item.body}</p>
              </div>
            ))}
          </div>

          <div className="speaker-stages-split">
            <div className="speaker-card speaker-split-card">
              <p className="speaker-card-kicker">Where I speak</p>
              <ul className="speaker-glance-list">
                {speaker.stages.map((stage) => (
                  <li key={stage}>{stage}</li>
                ))}
              </ul>
            </div>
            <div className="speaker-card speaker-split-card">
              <p className="speaker-card-kicker">How I show up</p>
              <ul className="speaker-format-pills">
                {speaker.formats.map((format) => (
                  <li key={format}>{format}</li>
                ))}
              </ul>
            </div>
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

          <h3 className="speaker-subhead">Selected platforms &amp; appearances</h3>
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

        <section className="case-section" aria-labelledby="speaker-media">
          <h2 id="speaker-media">Headshots &amp; stage photos</h2>
          <p className="case-section-sub">
            High-resolution photos cleared for conference banners, schedules, social cards, and
            press articles.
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
                Full-resolution original ({speaker.headshotFileName}) on Google Drive for print and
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
                      loading="eager"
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

        <section className="case-section" aria-labelledby="speaker-press">
          <h2 id="speaker-press">Selected press &amp; recognitions</h2>
          <p className="case-section-sub">
            Independent features, honours, and global recognition for editorial and programme use.
          </p>

          <ul className="speaker-recognition-grid">
            {speaker.recognitions.map((item) => (
              <li key={item.title} className="speaker-recognition-card">
                <p className="speaker-recognition-meta">
                  <span>{item.by}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.kind}</span>
                </p>
                <p className="speaker-recognition-title">
                  {item.href ? (
                    <a href={item.href}>
                      {item.title}
                      <span aria-hidden="true"> ↗</span>
                    </a>
                  ) : (
                    item.title
                  )}
                </p>
              </li>
            ))}
          </ul>

          <h3 id="speaker-links" className="speaker-subhead">
            Official links &amp; handles (one-click URL copy)
          </h3>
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
          <h2 id="speaker-contact">Bring this conversation to your stage</h2>
          <p className="case-section-sub">
            Share your event, audience, and dates, and Idris will recommend the strongest angle and
            format for your room.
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
                Inviting Idris for a keynote, live-coding workshop, panel, or guest lecture? Send
                your event brief via the contact form or book a quick 30-minute alignment call.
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
