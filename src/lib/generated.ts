// Typed access to build-time data written by scripts/fetch-data.mjs.
// The JSON files are committed, so the site still builds when a fetch fails.
import blogJson from "@/data/generated/blog.json";
import githubJson from "@/data/generated/github.json";
import instagramJson from "@/data/generated/instagram.json";
import youtubeJson from "@/data/generated/youtube.json";

export type RepoStats = {
  /** null for private repos or when the stats could not be fetched */
  stars: number | null;
  private: boolean;
  url: string;
};

export type RecentRepo = {
  name: string;
  fullName: string;
  description: string;
  url: string;
  language: string | null;
  stars: number;
  pushedAt: string;
};

type GithubFile = {
  /** YYYY-MM-DD, or null if data has never been fetched */
  fetchedAt: string | null;
  followers: number | null;
  repos: Record<string, RepoStats>;
  recentRepos?: RecentRepo[];
};

// Plain annotations (not casts) so a shape change in the JSON fails typecheck.
const github: GithubFile = githubJson;

const githubStats: Record<string, RepoStats> = github.repos;
export const githubFollowers: number | null = github.followers;
export const githubFetchedAt: string | null = github.fetchedAt;
export const recentGithubRepos: RecentRepo[] = github.recentRepos ?? [];

const normalizeRepo = (repo: string) =>
  repo
    .replace(/^https?:\/\/(www\.)?github\.com\//i, "")
    .replace(/(\.git)?\/*$/, "")
    .toLowerCase();

const statsByKey = new Map(
  Object.entries(githubStats).map(([repo, stats]) => [repo.toLowerCase(), stats]),
);

/**
 * True for a GitHub URL whose repo is private, so the page can leave out a
 * link that would 404. Once the repo is public, the next build shows it.
 */
export function isPrivateRepo(url: string): boolean {
  if (!/^https?:\/\/(www\.)?github\.com\//i.test(url)) return false;
  return statsByKey.get(normalizeRepo(url))?.private === true;
}

/** Star count for "owner/repo" (or a github.com URL); null if private or unknown. */
function starsFor(repo: string): number | null {
  return statsByKey.get(normalizeRepo(repo))?.stars ?? null;
}

/** Live star counts only when they help: 100 or more, and never on a card that hides them. */
const STAR_FLOOR = 100;
export function shownStars(project: { githubRepo?: string; hideStars?: boolean }): number | null {
  if (!project.githubRepo || project.hideStars) return null;
  const stars = starsFor(project.githubRepo);
  return stars !== null && stars >= STAR_FLOOR ? stars : null;
}

/** A post from the blog's RSS feed: date as YYYY-MM, newest first. */
export type BlogPost = {
  title: string;
  url: string;
  date: string;
  publishedAt?: string;
  summary?: string;
  image?: string;
};

type BlogFile = { fetchedAt: string | null; feed: string; posts: BlogPost[] };
const blog: BlogFile = blogJson;
export const blogPosts: BlogPost[] = blog.posts;
export const blogFetchedAt: string | null = blog.fetchedAt;

/** A video from the official YouTube Atom RSS feed for @olanetsoft. */
export type YoutubeVideo = {
  id: string;
  title: string;
  url: string;
  date: string;
  summary?: string;
};

type YoutubeFile = {
  fetchedAt: string | null;
  channelId: string;
  feed: string;
  videos: YoutubeVideo[];
};

const youtube: YoutubeFile = youtubeJson;
export const youtubeVideos: YoutubeVideo[] = youtube.videos;
export const youtubeFetchedAt: string | null = youtube.fetchedAt;

/** A post fetched from the official Meta Instagram Graph API. */
export type InstagramPost = {
  id: string;
  title: string;
  summary?: string;
  url: string;
  date: string;
  mediaType?: string;
  image?: string;
};

type InstagramFile = {
  fetchedAt: string | null;
  posts: InstagramPost[];
};

const instagram: InstagramFile = instagramJson;
export const instagramPosts: InstagramPost[] = instagram.posts;
export const instagramFetchedAt: string | null = instagram.fetchedAt;
