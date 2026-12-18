# idrisolubisi.com

Personal site of [Idris Olubisi](https://idrisolubisi.com), Senior Developer Relations Engineer and educator who builds AI agents.

Built with Next.js 16 (App Router), React 19, TypeScript and hand-written CSS. There is no UI framework and no CMS: content lives in typed data files, so every change is a pull request. A build step adds live GitHub numbers and new blog posts. Every route is prerendered as static content.

## Develop

```bash
npm install
npm run dev         # http://localhost:3000
npm run build       # production build; runs `data` and `icons` first
npm run start       # serve the production build
npm run lint
npm run typecheck
npm run format      # prettier --write .
npm run data        # refresh GitHub stats and blog posts in src/data/generated/
npm run icons       # rebuild public/icons.svg from src/components/icon-data.json
npm run cv          # refresh the CV PDF from the Google Doc
```

Requires Node 22 (see `.nvmrc`). Node 20.9 or later also works. `npm run dev` fetches nothing; it uses the committed files in `src/data/generated/`.

## The page

One page, in this order: the hero (status line, name and role, one intro, the call and the CV), Projects, Talks and workshops, Experience (with Community and Education), Writing, Recognition and Contact. The header links every section after the hero, plus the blog; an underline glides to the section being read.

## Where things live

| What                                                                            | Where                                                                                                                      |
| ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Name, intro, availability, links, hand-kept follower counts, the long summary   | `src/data/site.ts`                                                                                                         |
| Hero headline and intro                                                         | `src/data/hero.ts`                                                                                                         |
| The slow step (the hero clause's game): its steps; the dialog; physics, drawing | `src/data/hero.ts`; `src/components/SlowStep.tsx`; `src/lib/slow-step.ts`                                                  |
| Projects: the agent harness and More builds                                     | `src/data/projects.ts`                                                                                                     |
| Talks (the Latest card is the newest dated talk), speaking topics               | `src/data/talks.ts`                                                                                                        |
| Videos under Talks and workshops                                                | `src/data/videos.ts`                                                                                                       |
| The SwoopAgent case study (`/work/swoopagent`) and its trade diagram            | `src/data/swoopagent.ts`                                                                                                   |
| The AI readiness check (`/tools/ai-readiness`): the fetcher and checks; the API | `src/lib/ai-readiness.ts`; `netlify/functions/ai-check.mts`                                                                |
| Experience, community, education and skills                                     | `src/data/experience.ts`                                                                                                   |
| Curated articles, "Published on" platforms, writing stats                       | `src/data/writing.ts`                                                                                                      |
| Press, awards and interviews                                                    | `src/data/recognition.ts`                                                                                                  |
| Build-time data (written by `npm run data`, do not edit by hand)                | `src/data/generated/github.json`, `src/data/generated/blog.json`, typed in `src/lib/generated.ts`                          |
| Brand marks                                                                     | `src/components/icon-data.json`, built into `public/icons.svg` by `npm run icons`; used through `src/components/icons.tsx` |
| The footer flower, and the pull that grows it on a stem                         | `src/components/Bloom.tsx`; `src/lib/sprung-flower.ts`                                                                     |
| The doors to the three.js stages: the line icons; their one listener            | `src/components/ThreeDoor.tsx`; `src/components/ThreeDoorOpener.tsx`; icon rules in `globals.css`                          |
| The three.js stage: the shell and list of stages; its CSS; brand and renderer   | `src/lib/three-shell.ts`; `src/app/three-stage.css`; `src/lib/three-stage.ts`                                              |
| The flipped phone: stand-in and thumb; the scene; the physics; its CSS          | `src/lib/flipped-phone.ts`; `src/lib/flipped-phone-scene.ts`; `src/lib/flipped-phone-flight.ts`; its CSS in `src/app/`     |
| Crops of the stage photos for the phone's screen                                | `public/images/talks/*-phone.jpg`                                                                                          |
| Loose Leaf on the Merkle row: door; lesson and drawing; weight; 3D; its CSS     | `LooseLeafDoor.tsx`; `src/lib/loose-leaf.ts`, `loose-leaf-sim.ts`, `loose-leaf-three.ts`; `src/app/loose-leaf.css`         |
| Strung Years (the wire toy under On stage): the door; the piece; its CSS        | `src/components/Talks.tsx`; `src/lib/strung-years.ts`; `src/app/strung-years.css`; beads come from `src/data/talks.ts`     |
| The sign on each playful piece: its rules; what it says; how it goes            | the `@media screen` block by the doors in `globals.css`; each `data-hint`; `src/lib/played.ts`                             |
| Official brand wordmark and ID icon vectors                                     | `src/components/BrandMark.tsx`, exported as clean SVGs in `public/brand/`                                                  |
| Styles and design tokens                                                        | `src/app/globals.css`                                                                                                      |
| Fonts (`Poppins` for content, `IBM Plex Mono` for metadata, `Abnes` logos)      | `src/app/layout.tsx`, `src/components/BrandMark.tsx`                                                                       |
| Browser-bar colours (keep in step with `--bg` in `globals.css`)                 | `src/lib/theme.ts`                                                                                                         |
| Metadata and structured data (JSON-LD)                                          | `src/app/layout.tsx`                                                                                                       |
| Social preview image                                                            | `src/app/opengraph-image.tsx`                                                                                              |
| Favicon and home-screen icons                                                   | `src/app/icon.svg`, `favicon.ico`, `apple-icon.png`, `manifest.ts`; `public/icon-192.png`, `public/icon-512.png`           |
| Sitemap and robots                                                              | `src/app/sitemap.ts`, `src/app/robots.ts`                                                                                  |
| `/llms.txt` and `/llms-full.txt`                                                | `src/lib/llms.ts`, `src/lib/llms-full.ts`                                                                                  |
| CV PDF (refresh with `npm run cv`)                                              | `public/Idris-Olubisi-CV.pdf`                                                                                              |
| Portrait                                                                        | `public/images/idris-portrait.jpg`                                                                                         |
| The loose portrait on phones and the load knock                                 | `src/lib/portrait-roll.ts`, started by `HeroBackdrop.tsx`; phone rules in `globals.css`                                    |
| Card pictures (1280x800 JPEG; set `image` in projects.ts or experience.ts)      | `public/images/work/`, `public/images/community/`                                                                          |
| humans.txt                                                                      | `public/humans.txt`                                                                                                        |
| Archived 2020 post, served at `/how-to-create-react-app`                        | `src/content/how-to-create-react-app.ts`, images in `public/archive/`                                                      |

## Build-time data

`scripts/fetch-data.mjs` runs before every build and writes two committed files:

- `src/data/generated/github.json`: stars and visibility for each repo in its `REPOS` list, plus the GitHub follower count. Cards show no star counts; /llms-full.txt lists a repo's stars from 100 up. A link to a private repo is left out until the repo is public.
- `src/data/generated/blog.json`: posts from the blog's RSS feed (`https://blog.idrisolubisi.com/rss.xml`). Any post newer than the newest article in `src/data/writing.ts` appears at the top of Writing.

The script never fails a build. On a network or parse error it keeps the last good file. Set `GITHUB_TOKEN` (a token with no scopes is enough) locally or in Netlify's environment variables to avoid GitHub's unauthenticated rate limit. A local build rewrites both files, so commit or discard them.

When you add a project with a `githubRepo`, add the same `owner/repo` to `REPOS` in `scripts/fetch-data.mjs`. Without it /llms-full.txt gets no star count, and a private repo's link is not hidden.

Updated by hand, not by the build: the X, LinkedIn and Hashnode follower counts, the public repo count and the GitHub achievements in `src/data/site.ts`.

## For AI agents and crawlers

- `/llms.txt` and `/llms-full.txt` are route handlers that compose the text from the same data files as the page, so they always match it. A few fields, marked in their comments, are not shown on the page and feed only these files.
- `src/lib/webmcp.ts` (loaded by `src/components/AgentTools.tsx` only when `document.modelContext` or `navigator.modelContext` is present) registers five read-only WebMCP browser tools (`get_profile`, `list_projects`, `list_talks`, `list_writing`, `search_site`) from the same data files.
- `src/app/robots.ts` allows search engines and named AI crawlers.
- `src/app/layout.tsx` publishes ProfilePage, Person and WebSite structured data.

## Design

`Abnes` (outlined vectors) for the `IDRIS OLUBISI` wordmark and `ID` mark only, `Poppins` for all site copy, and `IBM Plex Mono` for labels and metadata. Dark by default, in pure black (`#000000`) with crisp white ink, a signature royal blue (`#013FE9`) radial hero glow and primary buttons, and sky blue (`#62B3EE`) accents; visitors can switch to a crisp light theme (`#000000` ink on cool white paper with `#013FE9` accents), and the choice is remembered. Content sits on raised cards with a hairline border, over faint film grain, and the header frosts once the page scrolls. Blue is the brand accent across section numbers, the nav underline, the highlighted intro clause, the footer flower, the SwoopAgent diagram, the 3D stages, the favicon and the share image; green is kept for things that are live now. On a desktop with a mouse, the project and community cards catch a soft light under the pointer and lean slightly toward it, and list rows light up as you point at them. Projects, more builds and community are picture cards: each one is a single link with a screenshot of the site, the repo page or README, his own event photo or the project's code, a name and a few words. The numbers behind each project are in `/llms.txt` and `/llms-full.txt`, not on the cards. The page is one centred 1080px column. Projects sit three to a row, and on phones each is one row with a small picture beside the text; talk videos sit three to a row too, and become a compact list on phones. More builds shows three cards, the videos six and On stage ten events (three videos and five events on phones), each with a Show all button for the rest. Phones also show the lead stage photo, Writing posts and Recommendations with expandable toggles, the case study diagram's cases whole, and talk videos open on YouTube rather than in the page's player. An event still to come carries a `date` in `src/data/talks.ts` and is marked upcoming until that day; the page and `/llms-full.txt` are rebuilt daily, so the mark drops on its own. Talks opens with his own stage photographs (`public/images/talks/`, listed in `src/data/talks.ts`). Talk videos play in a dialog on the page and load YouTube only on click. On load, one ring of lit grid lines goes out from the hero's live dot; on a desktop with a mouse, the pointer leaves a fading blue wake along the hero grid and bends the lines slightly around it (a small WebGL shader in `src/lib/grid-wake.ts`, loaded once the page is idle and drawing only while something moves); as the hero scrolls away, the dot docks beside the `ID` mark in the header, and the header hairline becomes a run trace with one segment per section (accent blue while read, grey once read). All three are CSS-first and need no extra requests. The theme switch spreads out in a circle where view transitions are supported. Motion is off for reduced-motion users, and print has its own styles. A line-drawn flower in the footer (`src/components/Bloom.tsx`) opens when the footer scrolls into view, and pulling it upward grows it out on a springy stem that whips back when let go (`src/lib/sprung-flower.ts`).

## Deploy

Netlify builds the site with `@netlify/plugin-nextjs` (see `netlify.toml`). The build fetches fresh data first, so GitHub stars and followers, new blog posts and the footer's "Last updated" month change on each deploy, and only then.

- **Redirects:** old Gatsby-era paths that are still in search indexes redirect in `next.config.ts`. `/blog` goes to blog.idrisolubisi.com, old posts go to their Hashnode or dev.to copies, and the old sitemap URLs go to `/sitemap.xml`.
- **Kept on purpose:** `public/dp.png` is the old site's avatar, kept because other sites link to it.
- **Press photos:** headshots and event photos live in a public Google Drive folder, linked from Contact (`site.links.photos`).
- After a deploy that changes URLs, resubmit `/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Credits

Brand marks from [Simple Icons](https://simpleicons.org) (CC0), shown only on the Contact profile links and drawn in the text colour.

## License

MIT. See `LICENSE`.
