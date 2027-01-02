import { feedHighlights } from "@/data/feed-highlights";
import { projects } from "@/data/projects";
import {
  blogFetchedAt,
  blogPosts,
  githubFetchedAt,
  instagramFetchedAt,
  instagramPosts,
  recentGithubRepos,
  youtubeFetchedAt,
  youtubeVideos,
} from "@/lib/generated";

export type FeedSource = "youtube" | "writing" | "linkedin" | "instagram" | "github" | "x";

export type FeedItem = {
  id: string;
  source: FeedSource;
  sourceLabel: string;
  title: string;
  summary?: string;
  url: string;
  /** ISO date YYYY-MM-DD (or YYYY-MM) for chronological ordering. */
  date: string;
  /** Optional YouTube video ID for inline playback via VideoDialog. */
  videoId?: string;
  /** True for video/reel entries so a play icon overlays the thumbnail. */
  isVideo?: boolean;
  /** Local image path or allowlisted remote thumbnail URL. */
  image?: string;
  imageAlt?: string;
  /** Optional CSS object-position for portrait thumbnails (e.g. Instagram reels). */
  imagePosition?: string;
  /** Secondary short metadata (e.g. language, stars, city, format). */
  meta?: string;
};

export const SOURCE_LABELS: Record<FeedSource, string> = {
  youtube: "YouTube",
  writing: "Writing",
  linkedin: "LinkedIn",
  instagram: "Instagram",
  github: "GitHub",
  x: "X",
};

export const SOURCE_ORDER: readonly FeedSource[] = [
  "youtube",
  "instagram",
  "linkedin",
  "writing",
  "github",
  "x",
];

const number = new Intl.NumberFormat("en-GB");

const projectImageByRepo = new Map(
  projects
    .filter((p) => p.githubRepo && p.image)
    .map((p) => [p.githubRepo!.toLowerCase(), p.image]),
);

/**
 * Merges all official public feeds (YouTube Atom RSS, Hashnode blog RSS,
 * GitHub REST API, and official Instagram Graph API when configured) with
 * curated LinkedIn/Instagram highlights, sorted newest first.
 */
export function buildFeedItems(): FeedItem[] {
  const items: FeedItem[] = [];
  const seenUrls = new Set<string>();

  const pushUnique = (item: FeedItem) => {
    const key = item.url.replace(/\/$/, "").toLowerCase();
    if (seenUrls.has(key)) return;
    seenUrls.add(key);
    items.push(item);
  };

  for (const video of youtubeVideos) {
    pushUnique({
      id: `yt-${video.id}`,
      source: "youtube",
      sourceLabel: SOURCE_LABELS.youtube,
      title: video.title,
      summary: video.summary,
      url: video.url,
      date: video.date,
      videoId: video.id,
      isVideo: true,
      image: `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`,
      imageAlt: video.title,
      meta: "Video",
    });
  }

  for (const post of instagramPosts) {
    const isReel = post.mediaType === "VIDEO";
    pushUnique({
      id: `ig-${post.id}`,
      source: "instagram",
      sourceLabel: SOURCE_LABELS.instagram,
      title: post.title,
      summary: post.summary,
      url: post.url,
      date: post.date,
      isVideo: isReel,
      image: post.image,
      imageAlt: post.title,
      imagePosition: "50% 24%",
      meta: isReel ? "Reel" : "Post",
    });
  }

  for (const h of feedHighlights) {
    pushUnique({
      id: h.id,
      source: h.source,
      sourceLabel: SOURCE_LABELS[h.source],
      title: h.title,
      summary: h.summary,
      url: h.url,
      date: h.date,
      isVideo: h.meta === "Reel" || h.meta === "Video",
      image: h.image,
      imageAlt: h.imageAlt ?? h.title,
      imagePosition: h.imagePosition ?? (h.source === "instagram" ? "50% 24%" : undefined),
      meta: h.meta,
    });
  }

  for (const post of blogPosts.slice(0, 8)) {
    pushUnique({
      id: `blog-${post.url}`,
      source: "writing",
      sourceLabel: SOURCE_LABELS.writing,
      title: post.title,
      summary: post.summary,
      url: post.url,
      date: post.publishedAt ?? `${post.date}-01`,
      image: post.image,
      imageAlt: post.title,
      meta: "Blog",
    });
  }

  for (const repo of recentGithubRepos) {
    const metaParts = [
      repo.language,
      repo.stars >= 10 ? `${number.format(repo.stars)} stars` : null,
    ].filter(Boolean);
    const projectImage = projectImageByRepo.get(repo.fullName.toLowerCase());
    pushUnique({
      id: `gh-${repo.fullName}`,
      source: "github",
      sourceLabel: SOURCE_LABELS.github,
      title: repo.name,
      summary: repo.description,
      url: repo.url,
      date: repo.pushedAt,
      image: projectImage,
      imageAlt: repo.name,
      imagePosition: projectImage ? "50% 0%" : undefined,
      meta: metaParts.join(", ") || "Repository",
    });
  }

  return items.sort((a, b) => b.date.localeCompare(a.date));
}

/** Most recent sync date across all official generated feeds, if available. */
export function latestFeedSyncDate(): string | null {
  const dates = [youtubeFetchedAt, blogFetchedAt, githubFetchedAt, instagramFetchedAt].filter(
    (d): d is string => Boolean(d),
  );
  if (!dates.length) return null;
  return dates.sort().at(-1) ?? null;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Formats "2026-04-02" as "2 Apr 2026" (or "Apr 2026" if day is absent). */
export function formatFeedDate(iso: string): string {
  const [year, month, day] = iso.split("-");
  const monthLabel = MONTHS[Number(month) - 1];
  if (!year || !monthLabel) return iso;
  if (!day) return `${monthLabel} ${year}`;
  return `${Number(day)} ${monthLabel} ${year}`;
}
