"use client";

import Image from "next/image";

/** Three flagship cards to a row on desktop; full width on phones minus container gutters and card frame padding. */
const FEATURE_CARD_SIZES = "(max-width: 759px) calc(100vw - 52px), (max-width: 1023px) 31vw, 390px";

/** Three cards to a row on desktop; on phones one compact row each, the picture 120px wide. */
const CARD_SIZES = "(max-width: 759px) 120px, (max-width: 1023px) 31vw, 390px";

/** Four small cards to a row, two on phones. */
const SMALL_CARD_SIZES = "(max-width: 759px) 46vw, (max-width: 1023px) 23vw, 290px";

type WorkCardProps = {
  /** Where the whole card goes. Without it the card is still: no light, no tilt (a private repo). */
  href?: string;
  rel?: string;
  image: string;
  /** Alt text only when the card is not a link; on a link the visible name labels it. */
  alt?: string;
  /** On the first screen: load at once (the lead harness card; the portrait has the high priority). */
  eager?: boolean;
  /** A short mono tag on the image: a proof metric or community role. */
  tag?: string;
  name: string;
  /** Optional short line under the title (used on Community cards; omitted on title-only Project cards). */
  line?: string;
  /** Compact mono kind/destination label beside the title (e.g. "Case study", "Live tool", "GitHub"). */
  kind?: string;
  /** Extra words for screen readers, such as a summary and destination. */
  srExtra?: string;
  size?: "feature" | "default" | "sm";
};

/**
 * Gallery-framed card for projects, more builds and community: a generously
 * padded 16:10 visual frame with concentric corners and a crisp caption bar.
 * The whole card is a single link.
 */
export function WorkCard({
  href,
  rel,
  image,
  alt = "",
  eager,
  tag,
  name,
  line,
  kind,
  srExtra,
  size = "default",
}: WorkCardProps) {
  const className = [
    "work-card",
    size === "feature" && "work-card--feature",
    size === "sm" && "work-card--sm",
    !line && "work-card--minimal",
    href && "spot",
    href && "tilt",
  ]
    .filter(Boolean)
    .join(" ");

  const body = (
    <>
      <span className="work-media">
        <Image
          src={image}
          alt={href ? "" : alt}
          width={1280}
          height={800}
          sizes={
            size === "sm" ? SMALL_CARD_SIZES : size === "feature" ? FEATURE_CARD_SIZES : CARD_SIZES
          }
          loading={eager ? "eager" : undefined}
        />
        {tag && (
          <span className="media-tag" aria-hidden="true">
            {tag}
          </span>
        )}
      </span>
      <div className="work-body">
        <div className="work-head">
          <h4 className="work-name">
            <span className="work-name-text">{name}</span>
          </h4>
          {(kind || href) && (
            <span className="work-kind" aria-hidden="true">
              {kind && <span>{kind}</span>}
              {href && <span className="work-arrow">↗</span>}
            </span>
          )}
        </div>
        {srExtra && <span className="sr-only">, {srExtra}. </span>}
        {line && <span className="work-line">{line}</span>}
        {tag && (
          <span className="work-badge-inline" aria-hidden="true">
            {tag}
          </span>
        )}
      </div>
    </>
  );

  return href ? (
    <a className={className} href={href} rel={rel}>
      {body}
    </a>
  ) : (
    <div className={className}>{body}</div>
  );
}
