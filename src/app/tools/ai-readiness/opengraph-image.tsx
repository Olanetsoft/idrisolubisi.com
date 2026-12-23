import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { ID_MARK_PATHS, ID_MARK_VIEWBOX } from "@/components/BrandMark";
import { site } from "@/data/site";
import { COLORS } from "@/lib/tokens";

export const alt = `AI readiness check · Free tool by ${site.name}`;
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

const CHECKS: readonly { num: string; name: string; detail: string }[] = [
  { num: "01", name: "llms.txt", detail: "Curated index for AI agents" },
  { num: "02", name: "HTML without JS", detail: "Readable before scripts run" },
  { num: "03", name: "Structured data", detail: "Valid JSON-LD schema" },
  { num: "04", name: "AI crawlers", detail: "robots.txt access rules" },
  { num: "05", name: "Sitemap", detail: "XML discovery map" },
];

export default async function AiReadinessOpenGraphImage() {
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
        backgroundImage: `radial-gradient(52% 76% at 82% 50%, rgba(1, 63, 233, 0.42), transparent 72%), radial-gradient(46% 58% at 14% 18%, rgba(1, 63, 233, 0.24), transparent 70%), linear-gradient(${C.grid} 1px, transparent 1px), linear-gradient(90deg, ${C.grid} 1px, transparent 1px)`,
        backgroundSize: "100% 100%, 100% 100%, 64px 64px, 64px 64px",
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
          <div style={{ display: "flex", color: C.accent, fontWeight: 500 }}>
            idrisolubisi.com/tools/ai-readiness
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 15,
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: C.accent,
            }}
          >
            FREE TOOL · INSTANT SITE AUDIT
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 58,
              fontWeight: 600,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            AI Readiness Check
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
            See how any website looks to AI agents, LLM crawlers, and answer engines in seconds.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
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
          border: "1px solid rgba(98, 179, 238, 0.3)",
          backgroundColor: "rgba(10, 14, 22, 0.92)",
          boxShadow: "0 24px 64px rgba(1, 63, 233, 0.32)",
          gap: 14,
          flexShrink: 0,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: 14,
            borderBottom: "1px solid rgba(244, 247, 252, 0.1)",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: C.text2,
            }}
          >
            FIVE LIVE CHECKS
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "4px 10px",
              borderRadius: 9999,
              border: "1px solid rgba(107, 214, 156, 0.35)",
              backgroundColor: "rgba(107, 214, 156, 0.12)",
              fontSize: 12,
              fontWeight: 600,
              color: "#6bd69c",
            }}
          >
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: 9999,
                backgroundColor: "#6bd69c",
              }}
            />
            LIVE
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
          {CHECKS.map((item) => (
            <div
              key={item.num}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "11px 14px",
                borderRadius: 12,
                border: "1px solid rgba(244, 247, 252, 0.08)",
                backgroundColor: "rgba(244, 247, 252, 0.03)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    display: "flex",
                    fontSize: 13,
                    fontWeight: 600,
                    color: C.accent,
                    width: 24,
                  }}
                >
                  {item.num}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <div style={{ display: "flex", fontSize: 16, fontWeight: 600, color: "#ffffff" }}>
                    {item.name}
                  </div>
                  <div style={{ display: "flex", fontSize: 13, color: C.text3 }}>{item.detail}</div>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  width: 10,
                  height: 10,
                  borderRadius: 9999,
                  backgroundColor: "#6bd69c",
                  flexShrink: 0,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>,
    fonts.length ? { ...size, fonts } : size,
  );
}
