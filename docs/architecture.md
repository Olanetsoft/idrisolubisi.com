# Architecture & Reference

Internal reference for [idrisolubisi.com](https://idrisolubisi.com) covering page structure, file layout, build-time data, AI crawler endpoints, design system, and deployment.

## Page structure

Single-page portfolio with supporting case-study and tool routes, ordered as:

1. **Hero** — `IDRIS OLUBISI` brand mark, role, intro (with the interactive Slow Step clause), primary `Send a message` CTA, and `CV (PDF)`.
2. **Projects** — Three-part Agent Harness sequence (`01 Act` SwoopAgent, `02 Verify` Midnight MCP server, `03 Observe` Agent Lookout) with dedicated case study pages, followed by `More builds`.
3. **Talks and workshops** — Stage photography, featured highlights, widescreen talks grid (with on-page YouTube dialog), and the `On stage` appearance log.
4. **Experience** — Exclusive accordion of roles (top role auto-opens on desktop only), Recommendations, Community cards, and Education.
5. **Writing** — Three featured editorial cards followed by the dated article archive (with the interactive `Loose Leaf` Merkle tree door).
6. **Recognition** — Featured press cards, honours, and interviews.
7. **Contact** — Live availability status (`Available now · London · [time] · UK Global Talent`), Netlify-backed contact form with honeypot spam protection, 30-minute call booking link, profile links, and speaker bio drawer (`For organisers`).

## Where things live

| What                                                                              | Where                                                                                                                       |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Name, intro, availability, links, hand-kept follower counts, long summary         | `src/data/site.ts`                                                                                                          |
| Hero headline and intro                                                           | `src/data/hero.ts`                                                                                                          |
| The slow step (hero interactive clause): steps, dialog, physics, drawing          | `src/data/hero.ts`; `src/components/SlowStep.tsx`; `src/lib/slow-step.ts`                                                   |
| Projects: Agent Harness and More builds                                           | `src/data/projects.ts`                                                                                                      |
| Case studies (`/work/swoopagent`, `/work/midnight-mcp`, `/work/agent-lookout`)    | `src/data/swoopagent.ts`, `src/data/midnight-mcp.ts`, `src/data/agent-lookout.ts`; `src/app/work/*/page.tsx`; `CaseToc.tsx` |
| Speaker profile & press kit (`/speaker`)                                          | `src/data/speaker.ts`; `src/app/speaker/page.tsx`; `src/components/SpeakerBioTabs.tsx`                                      |
| AI readiness check (`/tools/ai-readiness`): fetcher, checks, Netlify Function API | `src/lib/ai-readiness.ts`; `netlify/functions/ai-check.mts`                                                                 |
| Talks (Latest card is newest dated talk), speaking topics                         | `src/data/talks.ts`                                                                                                         |
| Videos under Talks and workshops                                                  | `src/data/videos.ts`                                                                                                        |
| Experience, community, education, and skills                                      | `src/data/experience.ts`                                                                                                    |
| Curated articles, "Published on" platforms, writing stats                         | `src/data/writing.ts`                                                                                                       |
| Press, awards, and interviews                                                     | `src/data/recognition.ts`                                                                                                   |
| Contact form, live London clock, and static Netlify Forms skeleton                | `src/components/Contact.tsx`; `src/components/ContactForm.tsx`; `src/components/LondonClock.tsx`; `public/__forms.html`     |
| Build-time data (written by `npm run data`, do not edit by hand)                  | `src/data/generated/github.json`, `src/data/generated/blog.json`, typed in `src/lib/generated.ts`                           |
| Brand marks (Simple Icons)                                                        | `src/components/icon-data.json`, built into `public/icons.svg` by `npm run icons`; used via `src/components/icons.tsx`      |
| Official brand wordmark and ID icon vectors                                       | `src/components/BrandMark.tsx`, exported as clean SVGs in `public/brand/`                                                   |
| Footer flower and spring stem interaction                                         | `src/components/Bloom.tsx`; `src/lib/sprung-flower.ts`                                                                      |
| Three.js stage doors and shared listener                                          | `src/components/ThreeDoor.tsx`; `src/components/ThreeDoorOpener.tsx`; icon rules in `src/app/globals.css`                   |
| Three.js stage shell, renderer, and styles                                        | `src/lib/three-shell.ts`; `src/app/three-stage.css`; `src/lib/three-stage.ts`                                               |
| Flipped phone stage: stand-in, scene, physics, CSS                                | `src/lib/flipped-phone.ts`, `flipped-phone-scene.ts`, `flipped-phone-flight.ts`; CSS in `src/app/`                          |
| Stage photo phone crops                                                           | `public/images/talks/*-phone.jpg`                                                                                           |
| Loose Leaf Merkle tree stage: door, simulation, 3D, CSS                           | `src/components/LooseLeafDoor.tsx`; `src/lib/loose-leaf*.ts`; `src/app/loose-leaf.css`                                      |
| Strung Years wire toy under On stage                                              | `src/components/Talks.tsx`; `src/lib/strung-years.ts`; `src/app/strung-years.css`; beads from `src/data/talks.ts`           |
| Interactive hints and played-state persistence                                    | `@media screen` block in `src/app/globals.css`; `data-hint`; `src/lib/played.ts`                                            |
| Styles and design tokens                                                          | `src/app/globals.css`                                                                                                       |
| Fonts (`Poppins`, `IBM Plex Mono`, `Abnes` vector logos)                          | `src/app/layout.tsx`, `src/components/BrandMark.tsx`                                                                        |
| Browser-bar theme colours (keep in sync with `--bg` in `globals.css`)             | `src/lib/theme.ts`                                                                                                          |
| Metadata and structured data (JSON-LD)                                            | `src/app/layout.tsx`                                                                                                        |
| Social preview image                                                              | `src/app/opengraph-image.tsx`                                                                                               |
| Favicons and home-screen icons                                                    | `src/app/icon.svg`, `favicon.ico`, `apple-icon.png`, `manifest.ts`; `public/icon-192.png`, `public/icon-512.png`            |
| Sitemap and robots                                                                | `src/app/sitemap.ts`, `src/app/robots.ts`                                                                                   |
| `/llms.txt` and `/llms-full.txt`                                                  | `src/lib/llms.ts`, `src/lib/llms-full.ts`                                                                                   |
| CV PDF (refresh with `npm run cv`)                                                | `public/Idris-Olubisi-CV.pdf`                                                                                               |
| Portrait and mobile roll interaction                                              | `public/images/idris-portrait.jpg`; `src/lib/portrait-roll.ts`; `src/components/HeroBackdrop.tsx`                           |
| Card imagery (`1280x800` JPEG; configured in `projects.ts` and `experience.ts`)   | `public/images/work/`, `public/images/community/`                                                                           |
| `humans.txt`                                                                      | `public/humans.txt`                                                                                                         |
| Archived 2020 post (`/how-to-create-react-app`)                                   | `src/content/how-to-create-react-app.ts`, images in `public/archive/`                                                       |

## Build-time data

`scripts/fetch-data.mjs` runs before every production build and writes two committed files:

- `src/data/generated/github.json`: stars and visibility for each repo in `REPOS`, plus the GitHub follower count. Cards omit star counts; `/llms-full.txt` lists repos with 100+ stars. Private repos omit their links until made public.
- `src/data/generated/blog.json`: posts from `https://blog.idrisolubisi.com/rss.xml`. Any post newer than the newest curated article in `src/data/writing.ts` appears automatically at the top of Writing.

The script never fails a build; on a network or parse error it preserves the last good file. Set `GITHUB_TOKEN` (no scopes needed) locally or in Netlify environment variables to avoid GitHub's unauthenticated rate limit.

When adding a project with a `githubRepo`, add the same `owner/repo` entry to `REPOS` in `scripts/fetch-data.mjs`. Hand-maintained figures (X, LinkedIn, and Hashnode follower counts, public repo count, and GitHub achievements) live in `src/data/site.ts`.

## Scripts

```bash
npm run dev         # local dev server (uses committed src/data/generated/, no network fetch)
npm run build       # runs `data` and `icons`, then Next.js production build
npm run start       # serve the production build
npm run lint        # ESLint
npm run typecheck   # TypeScript check
npm run format      # Prettier write across repo
npm run data        # refresh GitHub stats and blog RSS cache
npm run icons       # rebuild public/icons.svg from src/components/icon-data.json
npm run cv          # refresh public/Idris-Olubisi-CV.pdf from Google Doc
```

## AI agents and crawlers

- `/llms.txt` and `/llms-full.txt` compose structured plain-text summaries directly from the same typed data files used by the page.
- `src/lib/webmcp.ts` (loaded by `src/components/AgentTools.tsx` only when `document.modelContext` or `navigator.modelContext` is present) registers five read-only WebMCP browser tools (`get_profile`, `list_projects`, `list_talks`, `list_writing`, `search_site`).
- `src/app/robots.ts` allows search engines and named AI crawlers.
- `src/app/layout.tsx` publishes `ProfilePage`, `Person`, and `WebSite` JSON-LD structured data.

## Design system

- **Typography**: `Abnes` (outlined SVG vectors) strictly for the `IDRIS OLUBISI` wordmark and `ID` mark; `Poppins` for headings and body copy; `IBM Plex Mono` for metadata, labels, and code.
- **Colour & themes**: Dark by default (`#000000` ground, crisp white ink, `#013FE9` royal blue hero glow and primary CTAs, `#62B3EE` sky blue accents) with a remembered light theme (`#000000` ink on cool white paper with `#013FE9` accents) and circular view-transition switch where supported. Live indicators use green.
- **Layout & surfaces**: Centred `1240px` container, unified matte cards (`16px` flagship work frames, `14px` featured writing, experience drawers, quote cards, and press cards, `12px` talk thumbnails), subtle film grain, scroll-frosted header with a 6-segment scroll trace, pointer spotlight/tilt on desktop cards, reduced-motion support, and dedicated print styles.
- **Interactive details**: WebGL hero grid wake (`src/lib/grid-wake.ts`), three-stage 3D toys (`FlippedPhone`, `LooseLeaf`, `StrungYears`), interactive `SlowStep` hero modal, and spring-stem footer `Bloom`.

## Deploy

Netlify builds and deploys the site with `@netlify/plugin-nextjs` (see `netlify.toml`). Each production build refreshes GitHub and blog RSS data before compiling static routes.

- **Netlify Forms**: `public/__forms.html` provides the static build-time form skeleton (`name="contact"`, `netlify-honeypot="bot-field"`) so Netlify detects the form on Next.js 16 SSR/static deploys; `src/components/ContactForm.tsx` submits via AJAX `POST` to `/__forms.html`.
- **Redirects**: Legacy Gatsby-era paths redirect in `next.config.ts` (`/blog` to `blog.idrisolubisi.com`, legacy posts to Hashnode/Dev.to, old sitemap URLs to `/sitemap.xml`).
- **Kept on purpose**: `public/dp.png` is retained for external sites still linking to the previous avatar URL.
- **Press photos**: Headshots and event photos live in a public Google Drive folder linked from Contact (`site.links.photos`).
- **Search engines**: After URL changes, resubmit `/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Credits

Brand marks from [Simple Icons](https://simpleicons.org) (CC0), used on the Contact profile links.
