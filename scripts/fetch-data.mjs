// Build-time data pipeline: fetches official public data from GitHub REST API,
// the Hashnode blog RSS feed, the official YouTube channel Atom feed, and
// (when configured) the official Meta Instagram Graph API, then writes them to
// src/data/generated/*.json for the site to import.
//
// Run with: node scripts/fetch-data.mjs
// Optional env vars: GITHUB_TOKEN, INSTAGRAM_ACCESS_TOKEN
//
// Safety: every source uses an official public feed or official first-party API.
// Never scrapes private/authenticated pages or uses unofficial cookies.
//
// Resilience: this script must never fail a build. Network or parse errors log
// a one-line warning and leave the existing JSON untouched; a missing file is
// replaced by an empty but valid structure. The process always exits 0.
import { mkdir, readFile, writeFile } from "node:fs/promises";

const REPOS = [
  "Olanetsoft/swoopagent-claw",
  "Olanetsoft/midnight-mcp",
  "Olanetsoft/agent-lookout",
  "midnightntwrk/create-mn-app",
  "Olanetsoft/compact-playground",
  "axelarnetwork/foundry-axelar-gmp-example",
  "Olanetsoft/article-idea-generator",
  "Olanetsoft/audioboost",
  "midnightntwrk/example-zkloan",
  "Olanetsoft/learn-compact",
  "Olanetsoft/web3terms",
];
const GITHUB_USER = "Olanetsoft";
const YOUTUBE_CHANNEL_ID = "UCNI5jf7D6GhdZ1uBzBcCr5A";
const YOUTUBE_FEED = `https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`;
const BLOG_FEED = "https://blog.idrisolubisi.com/rss.xml";
const TIMEOUT_MS = 10_000;

const OUT_DIR = new URL("../src/data/generated/", import.meta.url);
const FEED_IMG_DIR = new URL("../public/images/feed/", import.meta.url);
const GITHUB_FILE = new URL("github.json", OUT_DIR);
const BLOG_FILE = new URL("blog.json", OUT_DIR);
const YOUTUBE_FILE = new URL("youtube.json", OUT_DIR);
const INSTAGRAM_FILE = new URL("instagram.json", OUT_DIR);

const today = new Date().toISOString().slice(0, 10);
const log = (msg) => console.log(`fetch-data: ${msg}`);
const warn = (msg) => console.warn(`fetch-data: warning: ${msg}`);

/** fetch with a hard timeout that also covers reading the body. */
async function fetchWithTimeout(url, { headers = {}, as = "json" } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { headers, signal: controller.signal });
    let body = null;
    if (res.ok) {
      if (as === "json") body = await res.json();
      else if (as === "buffer") body = Buffer.from(await res.arrayBuffer());
      else body = await res.text();
    }
    return { status: res.status, ok: res.ok, body };
  } finally {
    clearTimeout(timer);
  }
}

function describeError(err) {
  if (err?.name === "AbortError") return `timed out after ${TIMEOUT_MS / 1000}s`;
  return err?.cause?.code ?? err?.message ?? String(err);
}

async function readJson(file) {
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch {
    return null;
  }
}

async function writeJson(file, data) {
  await mkdir(OUT_DIR, { recursive: true });
  await writeFile(file, `${JSON.stringify(data, null, 2)}\n`);
}

/** On failure: keep an existing file as is, or create an empty valid one. */
async function keepOrCreate(file, empty, name) {
  if ((await readJson(file)) !== null) {
    log(`${name}: kept existing file`);
    return;
  }
  await writeJson(file, empty);
  log(`${name}: no existing file, wrote empty structure`);
}

// ---------------------------------------------------------------- Text helpers

const NAMED_ENTITIES = { amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", nbsp: " " };

/** Decodes XML entities in one pass so "&amp;lt;" correctly yields "&lt;". */
function decodeEntities(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code) => {
    if (code[0] === "#") {
      const n =
        code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(n) && n <= 0x10ffff ? String.fromCodePoint(n) : match;
    }
    return NAMED_ENTITIES[code.toLowerCase()] ?? match;
  });
}

/** The site forbids em-dashes; rewrite separator dashes into plain punctuation. */
function sanitizeTitle(title) {
  return title
    .replace(/ [—–] /g, ": ")
    .replace(/\s*—\s*/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Extracts a clean short preview line without hashtags, timestamps, or raw URLs. */
function summarizeText(raw, maxLen = 175) {
  if (!raw) return "";
  const cleaned = sanitizeTitle(
    raw
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(
        (line) =>
          line.length > 0 &&
          !/^#/.test(line) &&
          !/^\d{1,2}:\d{2}\b/.test(line) &&
          !/^https?:\/\//i.test(line) &&
          !/^(timestamps|connect with me|follow me|links?):?$/i.test(line),
      )
      .slice(0, 2)
      .join(" ")
      .replace(/https?:\/\/\S+/g, "")
      .replace(/#[A-Za-z0-9_]+/g, "")
      .replace(/\s+/g, " ")
      .trim(),
  );
  if (cleaned.length <= maxLen) return cleaned;
  return `${cleaned.slice(0, maxLen - 1).replace(/\s+\S*$/, "")}…`;
}

function tagText(xml, tag) {
  const match = xml.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`));
  if (!match) return null;
  const raw = match[1].replace(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/, "$1");
  return decodeEntities(raw).trim();
}

// ---------------------------------------------------------------- GitHub

function githubHeaders() {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "idrisolubisi.com-build",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return headers;
}

/** Returns { ok: true, stats } on a definitive answer, or { ok: false } on failure. */
async function fetchRepo(repo) {
  const fallbackUrl = `https://github.com/${repo}`;
  try {
    const res = await fetchWithTimeout(`https://api.github.com/repos/${repo}`, {
      headers: githubHeaders(),
    });
    if (res.status === 404) {
      // Private repos are invisible (404) to unauthenticated callers.
      return { ok: true, stats: { stars: null, private: true, url: fallbackUrl } };
    }
    if (!res.ok) {
      warn(`github ${repo}: HTTP ${res.status}`);
      return { ok: false };
    }
    const data = res.body;
    const isPrivate = data.private === true;
    return {
      ok: true,
      stats: {
        stars:
          isPrivate || typeof data.stargazers_count !== "number" ? null : data.stargazers_count,
        private: isPrivate,
        url: typeof data.html_url === "string" ? data.html_url : fallbackUrl,
      },
    };
  } catch (err) {
    warn(`github ${repo}: ${describeError(err)}`);
    return { ok: false };
  }
}

async function fetchFollowers() {
  try {
    const res = await fetchWithTimeout(`https://api.github.com/users/${GITHUB_USER}`, {
      headers: githubHeaders(),
    });
    if (!res.ok) {
      warn(`github followers: HTTP ${res.status}`);
      return { ok: false };
    }
    const followers = res.body?.followers;
    if (typeof followers !== "number") {
      warn("github followers: unexpected response shape");
      return { ok: false };
    }
    return { ok: true, followers };
  } catch (err) {
    warn(`github followers: ${describeError(err)}`);
    return { ok: false };
  }
}

async function fetchRecentRepos() {
  try {
    const res = await fetchWithTimeout(
      `https://api.github.com/users/${GITHUB_USER}/repos?sort=pushed&direction=desc&per_page=15&type=owner`,
      { headers: githubHeaders() },
    );
    if (!res.ok || !Array.isArray(res.body)) {
      warn(`github recent repos: HTTP ${res.status}`);
      return { ok: false };
    }
    const recentRepos = res.body
      .filter(
        (repo) =>
          repo &&
          !repo.fork &&
          !repo.archived &&
          !repo.private &&
          typeof repo.name === "string" &&
          repo.name.toLowerCase() !== GITHUB_USER.toLowerCase() &&
          repo.name.toLowerCase() !== "idrisolubisi.com" &&
          typeof repo.description === "string" &&
          repo.description.trim().length > 0,
      )
      .slice(0, 6)
      .map((repo) => ({
        name: repo.name,
        fullName: repo.full_name,
        description: sanitizeTitle(repo.description),
        url: repo.html_url,
        language: typeof repo.language === "string" ? repo.language : null,
        stars: typeof repo.stargazers_count === "number" ? repo.stargazers_count : 0,
        pushedAt: typeof repo.pushed_at === "string" ? repo.pushed_at.slice(0, 10) : today,
      }));
    return { ok: true, recentRepos };
  } catch (err) {
    warn(`github recent repos: ${describeError(err)}`);
    return { ok: false };
  }
}

async function updateGithub() {
  const empty = { fetchedAt: null, followers: null, repos: {}, recentRepos: [] };
  const previous = await readJson(GITHUB_FILE);

  const [followerResult, recentResult, ...repoResults] = await Promise.all([
    fetchFollowers(),
    fetchRecentRepos(),
    ...REPOS.map(fetchRepo),
  ]);

  const anySuccess = followerResult.ok || recentResult.ok || repoResults.some((r) => r.ok);
  if (!anySuccess) {
    warn("github: every request failed");
    await keepOrCreate(GITHUB_FILE, empty, "github.json");
    return;
  }

  // A single failed repo falls back to its last known stats rather than
  // overwriting good data with nulls because of a transient error.
  const repos = {};
  REPOS.forEach((repo, i) => {
    const result = repoResults[i];
    repos[repo] = result.ok
      ? result.stats
      : (previous?.repos?.[repo] ?? {
          stars: null,
          private: false,
          url: `https://github.com/${repo}`,
        });
  });
  const followers = followerResult.ok ? followerResult.followers : (previous?.followers ?? null);
  const recentRepos = recentResult.ok ? recentResult.recentRepos : (previous?.recentRepos ?? []);

  await writeJson(GITHUB_FILE, { fetchedAt: today, followers, repos, recentRepos });

  const publicCount = Object.values(repos).filter((r) => !r.private).length;
  const failed = repoResults.filter((r) => !r.ok).length;
  log(
    `github.json: ${REPOS.length} repos (${publicCount} public, ${REPOS.length - publicCount} private` +
      `${failed ? `, ${failed} failed` : ""}), ${recentRepos.length} recent repos, followers ${followers ?? "unknown"}`,
  );
}

// ---------------------------------------------------------------- Blog

function parseBlogFeed(xml) {
  const items = xml.match(/<item[\s>][\s\S]*?<\/item>/g) ?? [];
  const posts = [];
  for (const item of items) {
    const title = tagText(item, "title");
    const url = tagText(item, "link");
    const pub = tagText(item, "pubDate");
    const desc = tagText(item, "description");
    const enclosure = item.match(/<enclosure\b[^>]*\burl="([^"]+)"/i)?.[1] ?? null;
    const image =
      enclosure && /^https:\/\/cdn\.hashnode\.com\//.test(enclosure)
        ? decodeEntities(enclosure)
        : null;
    const when = pub ? new Date(pub) : null;
    if (!title || !url || !/^https:\/\/blog\.idrisolubisi\.com\//.test(url)) continue;
    if (!when || Number.isNaN(when.getTime())) continue;
    const summary = desc ? summarizeText(desc.replace(/<[^>]+>/g, " "), 160) : "";
    posts.push({
      title: sanitizeTitle(title),
      url,
      date: when.toISOString().slice(0, 7),
      publishedAt: when.toISOString().slice(0, 10),
      ...(summary ? { summary } : {}),
      ...(image ? { image } : {}),
    });
  }
  return posts;
}

async function updateBlog() {
  const empty = { fetchedAt: null, feed: BLOG_FEED, posts: [] };
  let posts;
  try {
    const res = await fetchWithTimeout(BLOG_FEED, { as: "text" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    posts = parseBlogFeed(res.body);
    // A 200 with nothing parsable (an outage page) must not wipe the data.
    if (posts.length === 0) throw new Error("feed contained no parsable posts");
  } catch (err) {
    warn(`blog: ${describeError(err)}`);
    await keepOrCreate(BLOG_FILE, empty, "blog.json");
    return;
  }
  await writeJson(BLOG_FILE, { fetchedAt: today, feed: BLOG_FEED, posts });
  log(`blog.json: ${posts.length} posts, newest ${posts[0].publishedAt ?? posts[0].date}`);
}

// ---------------------------------------------------------------- YouTube (Official Atom RSS)

function parseYoutubeFeed(xml) {
  const entries = xml.match(/<entry[\s>][\s\S]*?<\/entry>/g) ?? [];
  const videos = [];
  for (const entry of entries) {
    const id = tagText(entry, "yt:videoId");
    const title = tagText(entry, "title");
    const published = tagText(entry, "published");
    const description = tagText(entry, "media:description");
    const when = published ? new Date(published) : null;
    if (!id || !title || !when || Number.isNaN(when.getTime())) continue;
    const summary = summarizeText(description ?? "", 165);
    videos.push({
      id,
      title: sanitizeTitle(title),
      url: `https://www.youtube.com/watch?v=${id}`,
      date: when.toISOString().slice(0, 10),
      ...(summary ? { summary } : {}),
    });
  }
  return videos.slice(0, 12);
}

async function updateYoutube() {
  const empty = { fetchedAt: null, channelId: YOUTUBE_CHANNEL_ID, feed: YOUTUBE_FEED, videos: [] };
  let videos;
  try {
    const res = await fetchWithTimeout(YOUTUBE_FEED, { as: "text" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    videos = parseYoutubeFeed(res.body);
    if (videos.length === 0) throw new Error("feed contained no parsable videos");
  } catch (err) {
    warn(`youtube: ${describeError(err)}`);
    await keepOrCreate(YOUTUBE_FILE, empty, "youtube.json");
    return;
  }
  await writeJson(YOUTUBE_FILE, {
    fetchedAt: today,
    channelId: YOUTUBE_CHANNEL_ID,
    feed: YOUTUBE_FEED,
    videos,
  });
  log(`youtube.json: ${videos.length} videos, newest ${videos[0].date}`);
}

// ---------------------------------------------------------------- Instagram (Official Graph API only)

/**
 * Fetches latest posts from the official Meta Instagram Graph API when
 * INSTAGRAM_ACCESS_TOKEN is configured (Creator/Business account token).
 * Downloads thumbnails locally into public/images/feed/ so CDN URLs never expire.
 * When no token is set, leaves instagram.json untouched without making any request.
 */
async function updateInstagram() {
  const empty = { fetchedAt: null, posts: [] };
  const token = process.env.INSTAGRAM_ACCESS_TOKEN?.trim();
  if (!token) {
    await keepOrCreate(INSTAGRAM_FILE, empty, "instagram.json");
    return;
  }

  try {
    const fields = "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp";
    const endpoint = `https://graph.instagram.com/me/media?fields=${fields}&limit=12&access_token=${encodeURIComponent(token)}`;
    const res = await fetchWithTimeout(endpoint, { as: "json" });
    if (!res.ok || !Array.isArray(res.body?.data)) {
      throw new Error(`HTTP ${res.status}`);
    }

    await mkdir(FEED_IMG_DIR, { recursive: true });
    const posts = [];
    for (const item of res.body.data) {
      if (!item?.id || !item?.permalink || !item?.timestamp) continue;
      const safeId = String(item.id).replace(/[^A-Za-z0-9_-]/g, "");
      if (!safeId) continue;

      const remoteImage =
        item.media_type === "VIDEO" ? (item.thumbnail_url ?? item.media_url) : item.media_url;
      let localImage;
      if (typeof remoteImage === "string" && remoteImage.startsWith("https://")) {
        try {
          const imgRes = await fetchWithTimeout(remoteImage, { as: "buffer" });
          if (imgRes.ok && imgRes.body && imgRes.body.length > 0) {
            const filename = `ig-${safeId}.jpg`;
            await writeFile(new URL(filename, FEED_IMG_DIR), imgRes.body);
            localImage = `/images/feed/${filename}`;
          }
        } catch (err) {
          warn(`instagram image ${safeId}: ${describeError(err)}`);
        }
      }

      const rawCaption = typeof item.caption === "string" ? item.caption : "";
      const firstLine = sanitizeTitle(
        rawCaption
          .split(/\r?\n/)
          .map((l) => l.trim())
          .find((l) => l.length > 0 && !l.startsWith("#")) ?? "Instagram post",
      );
      const title =
        firstLine.length > 96 ? `${firstLine.slice(0, 95).replace(/\s+\S*$/, "")}…` : firstLine;
      const summary = summarizeText(rawCaption, 170);

      posts.push({
        id: safeId,
        title,
        summary: summary !== title ? summary : "",
        url: item.permalink,
        date: String(item.timestamp).slice(0, 10),
        mediaType: item.media_type ?? "IMAGE",
        ...(localImage ? { image: localImage } : {}),
      });
    }

    if (posts.length === 0) throw new Error("API returned no posts");
    await writeJson(INSTAGRAM_FILE, { fetchedAt: today, posts });
    log(`instagram.json: ${posts.length} posts, newest ${posts[0].date}`);
  } catch (err) {
    warn(`instagram: ${describeError(err)}`);
    await keepOrCreate(INSTAGRAM_FILE, empty, "instagram.json");
  }
}

// ---------------------------------------------------------------- main

for (const [name, task] of [
  ["github", updateGithub],
  ["blog", updateBlog],
  ["youtube", updateYoutube],
  ["instagram", updateInstagram],
]) {
  try {
    await task();
  } catch (err) {
    warn(`${name}: unexpected error: ${describeError(err)}`);
  }
}
// Let pending stdout drain instead of calling process.exit(); always succeed.
process.exitCode = 0;
