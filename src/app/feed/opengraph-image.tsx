import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { ID_MARK_PATHS, ID_MARK_VIEWBOX } from "@/components/BrandMark";
import { site } from "@/data/site";
import { COLORS } from "@/lib/tokens";

export const alt = `Feed and updates from ${site.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type OgFont = { name: string; data: ArrayBuffer; style: "normal"; weight: 400 | 500 | 600 };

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

async function loadPortraitDataUrl(): Promise<string> {
  const bytes = await readFile(join(process.cwd(), "public/images/idris-portrait.jpg"));
  return `data:image/jpeg;base64,${bytes.toString("base64")}`;
}

const C = COLORS.dark;

const CHANNELS = [
  { name: "YouTube", detail: "AI tools, career systems, and live demos" },
  { name: "Writing", detail: "Tutorials and engineering deep dives" },
  { name: "GitHub", detail: "Open-source tools and agent builds" },
  { name: "LinkedIn & Instagram", detail: "Talks, workshops, and daily builder tools" },
];

export default async function FeedOpenGraphImage() {
  const [portraitSrc, ...loadedFonts] = await Promise.all([
    loadPortraitDataUrl(),
    loadGoogleFont("Poppins", 600),
    loadGoogleFont("Poppins", 500),
    loadGoogleFont("Poppins", 400),
  ]);
  const fonts = loadedFonts.filter((f): f is OgFont => f !== null);
  const family = fonts.length ? "Poppins" : "Helvetica, Arial, sans-serif";

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 48,
        padding: "60px 72px",
        backgroundColor: C.bg,
        backgroundImage: `radial-gradient(52% 76% at 82% 50%, rgba(1, 63, 233, 0.36), transparent 72%), linear-gradient(${C.grid} 1px, transparent 1px), linear-gradient(90deg, ${C.grid} 1px, transparent 1px)`,
        backgroundSize: "100% 100%, 64px 64px, 64px 64px",
        color: C.text,
        fontFamily: family,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          height: "100%",
          maxWidth: 590,
          paddingBlock: 8,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 17,
          }}
        >
          <svg width="32" height="16" viewBox={ID_MARK_VIEWBOX}>
            <g fill="#ffffff">
              {ID_MARK_PATHS.map((d, i) => (
                <path key={i} d={d} />
              ))}
            </g>
          </svg>
          <div style={{ width: 1, height: 16, backgroundColor: "rgba(244, 247, 252, 0.2)" }} />
          <div style={{ display: "flex", color: C.accent, fontWeight: 500 }}>
            idrisolubisi.com/feed
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 18, fontWeight: 500, color: C.accent }}>
            Socials and updates
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 62,
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            Feed
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 23,
              fontWeight: 400,
              lineHeight: 1.42,
              color: C.text2,
            }}
          >
            Latest videos, tutorials, shipped open-source tools, and social highlights in one place.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "center",
              width: 44,
              height: 44,
              borderRadius: 9999,
              overflow: "hidden",
              border: "2px solid rgba(98, 179, 238, 0.55)",
              backgroundColor: "#0c1018",
            }}
          >
            <img
              src={portraitSrc}
              alt=""
              width={44}
              height={50}
              style={{ width: 44, height: 50 }}
            />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <div style={{ display: "flex", fontSize: 17, fontWeight: 600, color: "#ffffff" }}>
              {site.name}
            </div>
            <div style={{ display: "flex", fontSize: 14, color: C.text3 }}>@{site.handle}</div>
          </div>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: 416,
          padding: "26px 28px",
          borderRadius: 20,
          border: "1px solid rgba(98, 179, 238, 0.25)",
          backgroundColor: "#0c1018",
          gap: 14,
          flexShrink: 0,
        }}
      >
        <div
          style={{
            display: "flex",
            paddingBottom: 12,
            borderBottom: "1px solid rgba(244, 247, 252, 0.1)",
            fontSize: 15,
            fontWeight: 600,
            color: C.text2,
          }}
        >
          Channels included
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {CHANNELS.map((ch) => (
            <div
              key={ch.name}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 3,
                padding: "12px 14px",
                borderRadius: 12,
                border: "1px solid rgba(244, 247, 252, 0.08)",
                backgroundColor: "rgba(244, 247, 252, 0.03)",
              }}
            >
              <div style={{ display: "flex", fontSize: 16, fontWeight: 600, color: "#ffffff" }}>
                {ch.name}
              </div>
              <div style={{ display: "flex", fontSize: 13, color: C.text3 }}>{ch.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </div>,
    fonts.length ? { ...size, fonts } : size,
  );
}
