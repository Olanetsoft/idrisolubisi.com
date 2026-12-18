import { ImageResponse } from "next/og";
import {
  ID_MARK_PATHS,
  ID_MARK_VIEWBOX,
  WORDMARK_FIRST_PATHS,
  WORDMARK_LAST_PATHS,
  WORDMARK_VIEWBOX,
} from "@/components/BrandMark";
import { site } from "@/data/site";
import { COLORS } from "@/lib/tokens";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type OgFont = { name: string; data: ArrayBuffer; style: "normal"; weight: 400 | 500 | 600 };

// Request the CSS with a legacy UA so Google serves TTF, which next/og can embed.
async function loadGoogleFont(family: string, weight: 400 | 500 | 600): Promise<OgFont | null> {
  try {
    const cssRes = await fetch(
      `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family).replace(/%20/g, "+")}:wght@${weight}&display=swap`,
      {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 6.1; WOW64; rv:20.0) Gecko/20100101 Firefox/20.0",
        },
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!cssRes.ok) return null;
    const css = await cssRes.text();
    const url = css.match(/src:\s*url\(([^)]+)\)\s*format\('(truetype|opentype|woff)'\)/)?.[1];
    if (!url) return null;
    // A failed font download would otherwise hand next/og an error page as a font.
    const fontRes = await fetch(url, { signal: AbortSignal.timeout(5000) });
    if (!fontRes.ok) return null;
    return {
      name: family,
      data: await fontRes.arrayBuffer(),
      style: "normal",
      weight,
    };
  } catch {
    return null;
  }
}

// The share image uses the dark theme, the site's default.
const C = COLORS.dark;

export default async function OpenGraphImage() {
  const fonts = (
    await Promise.all([
      loadGoogleFont("Poppins", 600),
      loadGoogleFont("Poppins", 500),
      loadGoogleFont("Poppins", 400),
    ])
  ).filter((f): f is OgFont => f !== null);
  const family = fonts.length ? "Poppins" : "Helvetica, Arial, sans-serif";

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "70px 80px 64px",
        backgroundColor: C.bg,
        backgroundImage: `radial-gradient(62% 72% at 18% 10%, rgba(1, 63, 233, 0.36), transparent 72%), radial-gradient(46% 52% at 88% 85%, rgba(98, 179, 238, 0.14), transparent 70%), linear-gradient(${C.grid} 1px, transparent 1px), linear-gradient(90deg, ${C.grid} 1px, transparent 1px)`,
        backgroundSize: "100% 100%, 100% 100%, 64px 64px, 64px 64px",
        color: C.text,
        fontFamily: family,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <svg width="452" height="105" viewBox={WORDMARK_VIEWBOX}>
          <g fill="#ffffff">
            {WORDMARK_FIRST_PATHS.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
          <g fill={C.accent}>
            {WORDMARK_LAST_PATHS.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
        </svg>
        <div style={{ display: "flex", fontSize: 30, fontWeight: 500, color: C.text }}>
          {site.role} · {site.location}, UK
        </div>
        <div style={{ display: "flex", fontSize: 28, fontWeight: 600, color: C.accent }}>
          {site.tagline}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 23,
            color: C.text2,
            maxWidth: 960,
            lineHeight: 1.4,
          }}
        >
          Backend engineer turned developer relations engineer and educator, now building AI agents.
          Founder of Web3 Afrika and freeCodeCamp author.
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 23,
          color: C.text3,
          borderTop: "1px solid rgba(244, 247, 252, 0.14)",
          paddingTop: 24,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="42" height="20" viewBox={ID_MARK_VIEWBOX}>
            <g fill="#ffffff">
              {ID_MARK_PATHS.map((d, i) => (
                <path key={i} d={d} />
              ))}
            </g>
          </svg>
          <div style={{ display: "flex", color: C.accent, fontWeight: 500 }}>idrisolubisi.com</div>
        </div>
        <div style={{ display: "flex", color: C.text2 }}>@olanetsoft</div>
      </div>
    </div>,
    fonts.length ? { ...size, fonts } : size,
  );
}
