# Social Feed Setup (`/feed`)

The `/feed` page combines automated weekly pulls from **official, read-only public feeds and first-party APIs** with curated highlights from platforms that do not expose an open personal API. Nothing is scraped, and no unofficial cookies or headless sessions are used.

## Sources

| Source | Method | Refresh cadence | Account risk |
| --- | --- | --- | --- |
| **YouTube (`@olanetsoft`)** | Official YouTube Atom RSS feed (`youtube.com/feeds/videos.xml`) | Weekly (GitHub Action) + every deploy | None (official public feed) |
| **Blog (`blog.idrisolubisi.com`)** | Official Hashnode RSS feed (`blog.idrisolubisi.com/rss.xml`) | Weekly (GitHub Action) + every deploy | None (official public feed) |
| **GitHub (`Olanetsoft`)** | Official GitHub REST API (`api.github.com`) | Weekly (GitHub Action) + every deploy | None (official API) |
| **Instagram** | Official Meta Instagram Graph API (`graph.instagram.com/me/media`) when `INSTAGRAM_ACCESS_TOKEN` is set, plus curated entries | Weekly (GitHub Action) + every deploy | None (official Meta API) |
| **LinkedIn** | Curated highlights in `src/data/feed-highlights.ts` | On commit | None (no scraping) |

## Connecting Instagram automatically (Official Meta Graph API)

If your Instagram account is a free **Creator** or **Business** account, you can enable automatic weekly Instagram syncing in 3 steps:

1. Create a Meta app at [developers.facebook.com](https://developers.facebook.com/) with the **Instagram** product enabled and generate a **long-lived Instagram user access token** (60-day token, scoped read-only to your own media).
2. In your GitHub repo, go to **Settings → Secrets and variables → Actions** and add a repository secret named `INSTAGRAM_ACCESS_TOKEN`.
3. Trigger **Actions → Refresh social feed data → Run workflow** once to pull your latest 12 posts and cache their thumbnails locally under `public/images/feed/`.

> Note: Meta long-lived tokens are valid for 60 days and can be refreshed via the official `https://graph.instagram.com/refresh_access_token` endpoint. If a token ever expires, the build still succeeds and keeps the last fetched posts untouched.

## Adding LinkedIn or pinned Instagram highlights

Edit `src/data/feed-highlights.ts` and add an entry with `source`, `title`, `summary`, `url`, `date` (`YYYY-MM-DD`), and optional local `image`.
