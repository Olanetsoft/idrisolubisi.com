import { readFile } from "node:fs/promises";
import { join } from "node:path";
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

async function loadPortraitDataUrl(): Promise<string> {
  const bytes = await readFile(join(process.cwd(), "public/images/idris-portrait.jpg"));
  return `data:image/jpeg;base64,${bytes.toString("base64")}`;
}

const C = COLORS.dark;

const STATS: readonly { value: string; label?: string }[] = [
  { value: "AI Agents" },
  { value: "UK Global Talent" },
  { value: "10M+", label: "tutorial reads" },
  { value: "Web3 Afrika" },
];

export default async function OpenGraphImage() {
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
        gap: 52,
        padding: "72px 84px",
        backgroundColor: C.bg,
        backgroundImage: `radial-gradient(50% 72% at 80% 50%, rgba(1, 63, 233, 0.44), transparent 72%), radial-gradient(48% 58% at 14% 18%, rgba(1, 63, 233, 0.24), transparent 70%), linear-gradient(${C.grid} 1px, transparent 1px), linear-gradient(90deg, ${C.grid} 1px, transparent 1px)`,
        backgroundSize: "100% 100%, 100% 100%, 64px 64px, 64px 64px",
        color: C.text,
        fontFamily: family,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 24,
          maxWidth: 660,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 19,
            color: C.text3,
          }}
        >
          <svg width="32" height="16" viewBox={ID_MARK_VIEWBOX}>
            <g fill="#ffffff">
              {ID_MARK_PATHS.map((d, i) => (
                <path key={i} d={d} />
              ))}
            </g>
          </svg>
          <div
            style={{
              width: 1,
              height: 16,
              backgroundColor: "rgba(244, 247, 252, 0.2)",
            }}
          />
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: 9999,
              backgroundColor: "#6bd69c",
            }}
          />
          <div style={{ display: "flex", color: C.accent, fontWeight: 500 }}>idrisolubisi.com</div>
          <div style={{ display: "flex", color: C.text3 }}>·</div>
          <div style={{ display: "flex", color: C.text2 }}>{site.location}, UK</div>
        </div>

        <svg width="470" height="109" viewBox={WORDMARK_VIEWBOX}>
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

        <div
          style={{
            display: "flex",
            fontSize: 31,
            fontWeight: 500,
            color: C.text,
            lineHeight: 1.25,
          }}
        >
          {site.role}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            marginTop: 6,
          }}
        >
          {STATS.map((item) => (
            <div
              key={item.value}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                padding: "9px 14px",
                borderRadius: 9999,
                border: "1px solid rgba(98, 179, 238, 0.28)",
                backgroundColor: "rgba(12, 16, 24, 0.88)",
                fontSize: 15,
                whiteSpace: "nowrap",
              }}
            >
              <span style={{ color: "#ffffff", fontWeight: 600 }}>{item.value}</span>
              {item.label && <span style={{ color: C.text2, fontWeight: 400 }}>{item.label}</span>}
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 332,
          height: 332,
          borderRadius: 9999,
          padding: 4,
          backgroundImage:
            "linear-gradient(145deg, rgba(98, 179, 238, 0.62), rgba(1, 63, 233, 0.55), rgba(244, 247, 252, 0.14))",
          boxShadow: "0 0 84px rgba(1, 63, 233, 0.52)",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
            width: 324,
            height: 324,
            borderRadius: 9999,
            overflow: "hidden",
            backgroundColor: "#0c1018",
          }}
        >
          <img
            src={portraitSrc}
            alt=""
            width={324}
            height={368}
            style={{ width: 324, height: 368 }}
          />
        </div>
      </div>
    </div>,
    fonts.length ? { ...size, fonts } : size,
  );
}
