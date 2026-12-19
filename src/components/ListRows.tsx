"use client";

import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";
import type { FeaturedVideo } from "@/data/videos";
import { PressLogo } from "./OutletLogo";

/**
 * The rows of the long lists on the home page. Nothing here needs the browser:
 * they are client components because the page's inline data carries a client
 * component's props but not its markup. Each row still arrives whole in the
 * HTML, and the markup is sent once, here, rather than again for every row.
 */

export function VideoRow({
  video,
  extra,
  eager,
}: {
  video: FeaturedVideo;
  extra?: boolean;
  eager?: boolean;
}) {
  const { id, start, thumb = "hqdefault", title, kind, context, year } = video;
  return (
    <li className="video" data-extra={extra}>
      <a
        className="video-link"
        href={`https://www.youtube.com/watch?v=${id}${start ? `&t=${start}s` : ""}`}
        data-video-id={id}
        data-video-start={start}
        data-video-title={title}
      >
        <span className="video-thumb">
          <Image
            src={`https://i.ytimg.com/vi/${id}/${thumb}.jpg`}
            alt=""
            width={480}
            height={360}
            loading={eager ? "eager" : undefined}
            sizes="(max-width: 759px) 112px, (max-width: 1023px) 30vw, 350px"
          />
          <span className="video-play" aria-hidden="true">
            <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor">
              <path d="M4.5 3.1v9.8L12.7 8 4.5 3.1Z" />
            </svg>
          </span>
        </span>
        <span className="video-text">
          <span className="video-title">{title}</span>
          <span className="sr-only">, </span>
          <span className="video-meta">
            {kind}, {context}, {year}
          </span>
        </span>
      </a>
    </li>
  );
}

export function StageRow({
  year,
  event,
  href,
  kind,
  heard,
  extra,
}: {
  year?: string;
  event: string;
  href?: string;
  /** What the row shows after the event. */
  kind: string;
  /** What a screen reader hears inside a linked row: the year and kind are in its name. */
  heard?: string;
  extra?: boolean;
}) {
  // A linked row reads as one link with the year and kind in its name,
  // so the three Web3 Lagos rows don't share one name.
  const linkOnly = href ? true : undefined;
  return (
    <li className="row-item stage-row" data-extra={extra}>
      <span className="stage-year" aria-hidden={linkOnly}>
        {year}
      </span>
      <span className="stage-event">
        {href ? (
          <a className="card-link" href={href}>
            {event}
            <span className="sr-only">, {heard}</span>
          </a>
        ) : (
          <>
            {year && <span className="sr-only">, </span>}
            {event}
          </>
        )}
      </span>
      <span className="stage-kind" aria-hidden={linkOnly}>
        <span className="sr-only">, </span>
        {kind}
      </span>
    </li>
  );
}

export function ArticleRow({
  date,
  month,
  outlet,
  href,
  title,
  children,
}: {
  date: string;
  month: string;
  outlet: string;
  href: string;
  title: string;
  /** The Loose Leaf door, on the row it hangs from. */
  children?: ReactNode;
}) {
  return (
    <li className="row-item">
      <p className="card-kicker">
        <time dateTime={date}>{month}</time>
        <span aria-hidden="true">·</span>
        <span className="sr-only">, </span>
        {outlet}
      </p>
      <h3 className="card-title">
        <a className="card-link" href={href} title={title}>
          {title}
        </a>
      </h3>
      {children}
    </li>
  );
}

function splitLead(point: string): { lead?: string; body: string } {
  const idx = point.indexOf(": ");
  if (idx > 0 && idx <= 36) {
    return { lead: point.slice(0, idx), body: point.slice(idx + 2) };
  }
  return { body: point };
}

export function RoleRow({
  title,
  company,
  years,
  points,
  url,
  defaultOpenDesktop,
}: {
  title: string;
  company: string;
  years: string;
  points?: string[];
  url?: string;
  defaultOpenDesktop?: boolean;
}) {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (!defaultOpenDesktop || !detailsRef.current) return;
    if (window.matchMedia("(min-width: 760px)").matches) {
      detailsRef.current.open = true;
    }
  }, [defaultOpenDesktop]);

  function handleToggle() {
    const current = detailsRef.current;
    if (!current?.open) return;
    const list = current.closest(".xp-list");
    if (!list) return;
    list.querySelectorAll<HTMLDetailsElement>("details.xp-details[open]").forEach((el) => {
      if (el !== current) el.open = false;
    });
  }

  if (!points?.length) {
    return (
      <li className="xp-item">
        <div className="xp-row">
          <span className="xp-title">{title}</span>
          <span className="xp-where">
            <span className="xp-company">
              <span className="sr-only">, </span>
              {company}
            </span>
            <span className="xp-years">
              <span className="sr-only">, </span>
              {years}
            </span>
          </span>
        </div>
      </li>
    );
  }
  return (
    <li className="xp-item">
      <details
        className="xp-details"
        name="experience-roles"
        ref={detailsRef}
        onToggle={handleToggle}
      >
        <summary className="xp-row xp-summary">
          <span className="xp-title">{title}</span>
          <span className="xp-where">
            <span className="xp-company">
              <span className="sr-only">, </span>
              {company}
            </span>
            <span className="xp-meta">
              <span className="xp-years">
                <span className="sr-only">, </span>
                {years}
              </span>
              <span className="xp-toggle" aria-hidden="true" />
            </span>
          </span>
        </summary>
        <div className="xp-panel">
          <ul className="xp-points">
            {points.map((point) => {
              const { lead, body } = splitLead(point);
              return (
                <li key={point}>
                  {lead && <strong className="xp-point-lead">{lead}: </strong>}
                  <span>{body}</span>
                </li>
              );
            })}
          </ul>
          {url && (
            <p className="xp-link">
              <a href={url}>
                {url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                <span aria-hidden="true"> ↗</span>
              </a>
            </p>
          )}
        </div>
      </details>
    </li>
  );
}

export function QuoteRow({
  quote,
  href,
  name,
  relation,
}: {
  quote: string;
  href: string;
  name: string;
  relation: string;
}) {
  return (
    <li>
      <figure className="quote-card">
        <blockquote className="quote-text">
          <p>“{quote}”</p>
        </blockquote>
        <figcaption className="quote-by">
          <a href={href}>{name}</a>
          <span className="quote-relation">{relation}</span>
        </figcaption>
      </figure>
    </li>
  );
}

function PressTitle({ title, href }: { title: string; href?: string }) {
  return href ? (
    <a className="card-link" href={href} title={title}>
      {title}
    </a>
  ) : (
    <span title={title}>{title}</span>
  );
}

type PressProps = { by: string; title: string; href?: string };

export function PressCard({ by, title, href }: PressProps) {
  return (
    <li className="press-card">
      <div className="press-card-head">
        <PressLogo outlet={by} />
        {href && (
          <span className="press-card-arrow" aria-hidden="true">
            ↗
          </span>
        )}
      </div>
      <h4 className="press-headline">
        <PressTitle title={title} href={href} />
      </h4>
    </li>
  );
}

/** A row: who, set strong, then the headline small. The row is the link. */
export function PressRow({ by, title, href }: PressProps) {
  return (
    <li className="row-item press-row">
      <p className="press-by">{by}</p>
      <h4 className="card-title">
        <PressTitle title={title} href={href} />
      </h4>
    </li>
  );
}
