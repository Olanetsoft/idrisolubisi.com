"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import {
  formatFeedDate,
  SOURCE_LABELS,
  SOURCE_ORDER,
  type FeedItem,
  type FeedSource,
} from "@/lib/feed";

type FilterValue = "all" | FeedSource;

const SOURCE_CHANGE_EVENT = "feed-source-change";

function subscribe(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener(SOURCE_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(SOURCE_CHANGE_EVENT, callback);
  };
}

function getSourceParam(): string | null {
  return new URLSearchParams(window.location.search).get("source");
}

function getServerSourceParam(): string | null {
  return null;
}

/**
 * Filterable chronological stream across YouTube, Instagram, LinkedIn,
 * Writing, and GitHub. Every row shares one clean horizontal structure on
 * both desktop and mobile, with thumbnails pinned cleanly beside media items.
 */
export function FeedTimeline({ items }: { items: FeedItem[] }) {
  const activeSources = SOURCE_ORDER.filter((src) => items.some((item) => item.source === src));
  const rawParam = useSyncExternalStore(subscribe, getSourceParam, getServerSourceParam);
  const active: FilterValue =
    rawParam && activeSources.includes(rawParam as FeedSource) ? (rawParam as FeedSource) : "all";

  const select = (next: FilterValue) => {
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("source");
    else url.searchParams.set("source", next);
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    window.dispatchEvent(new Event(SOURCE_CHANGE_EVENT));
  };

  const countFor = (src: FeedSource) => items.filter((item) => item.source === src).length;
  const visible = active === "all" ? items : items.filter((item) => item.source === active);

  return (
    <div className="feed-timeline">
      <div className="feed-filters" role="group" aria-label="Filter feed by platform">
        <button
          type="button"
          aria-pressed={active === "all"}
          className="speaker-bio-tab"
          data-active={active === "all" || undefined}
          onClick={() => select("all")}
        >
          <span>All</span>
          <span className="speaker-bio-count">{items.length}</span>
        </button>
        {activeSources.map((src) => {
          const isSelected = active === src;
          return (
            <button
              key={src}
              type="button"
              aria-pressed={isSelected}
              className="speaker-bio-tab"
              data-active={isSelected || undefined}
              onClick={() => select(src)}
            >
              <span>{SOURCE_LABELS[src]}</span>
              <span className="speaker-bio-count">{countFor(src)}</span>
            </button>
          );
        })}
      </div>

      <ol className="feed-rows" aria-live="polite">
        {visible.map((item) => {
          const isYoutube = item.source === "youtube" && Boolean(item.videoId);
          const dateLabel = formatFeedDate(item.date);
          return (
            <li key={item.id} className="feed-row-item">
              <article className={`feed-row${item.image ? " feed-row--media" : ""}`}>
                <time className="feed-row-date" dateTime={item.date}>
                  {dateLabel}
                </time>

                <div className="feed-row-content">
                  <div className="feed-row-meta">
                    <span className="feed-source">{item.sourceLabel}</span>
                    <time className="feed-row-date-mobile" dateTime={item.date}>
                      {dateLabel}
                    </time>
                    {item.meta && <span className="feed-submeta">{item.meta}</span>}
                  </div>

                  <h2 className="feed-row-title">
                    <a
                      className="feed-row-link"
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-video-id={isYoutube ? item.videoId : undefined}
                      data-video-title={isYoutube ? item.title : undefined}
                    >
                      <span>{item.title}</span>
                      <span className="feed-row-arrow" aria-hidden="true">
                        ↗
                      </span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </h2>

                  {item.summary && <p className="feed-row-summary">{item.summary}</p>}
                </div>

                {item.image && (
                  <div
                    className={`feed-row-thumb${isYoutube ? " feed-row-thumb--video" : ""}`}
                    aria-hidden="true"
                  >
                    <Image
                      src={item.image}
                      alt=""
                      width={480}
                      height={300}
                      sizes="(max-width: 759px) 104px, 212px"
                      style={
                        item.imagePosition ? { objectPosition: item.imagePosition } : undefined
                      }
                    />
                    {item.isVideo && (
                      <span className="video-play feed-play" aria-hidden="true">
                        <svg viewBox="0 0 12 12" width="10" height="10" fill="currentColor">
                          <path d="M3 2.1v7.8L10 6z" />
                        </svg>
                      </span>
                    )}
                  </div>
                )}
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
