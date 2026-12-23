import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { ID_MARK_PATHS, ID_MARK_VIEWBOX } from "@/components/BrandMark";
import { site } from "@/data/site";
import { COLORS } from "@/lib/tokens";

export const OG_SIZE = { width: 1200, height: 630 };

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

async function loadImageDataUrl(publicRelativePath: string): Promise<string> {
  const bytes = await readFile(join(process.cwd(), "public", publicRelativePath));
  const mime = publicRelativePath.endsWith(".png") ? "image/png" : "image/jpeg";
  return `data:${mime};base64,${bytes.toString("base64")}`;
}

const C = COLORS.dark;

export type CaseOgSpec = {
  /** Path displayed in the top bar, e.g. "idrisolubisi.com/work/swoopagent". */
  urlLabel: string;
  /** Eyebrow above the title, e.g. "01 ACT · CASE STUDY". */
  kicker: string;
  /** Large display headline. */
  title: string;
  /** Short 2-line summary. */
  summary: string;
  /** Three short proof pills along the bottom of the left column. */
  pills: readonly string[];
  /** Path under `public/` for the 1280x800 project preview image. */
  previewImage: string;
  /** Compact stack caption below the framed preview. */
  stackLabel: string;
};

/** Shared 1200x630 OpenGraph / Twitter card builder for flagship case studies. */
export async function renderCaseOgImage(spec: CaseOgSpec) {
  const [portraitSrc, previewSrc, ...loadedFonts] = await Promise.all([
    loadImageDataUrl("images/idris-portrait.jpg"),
    loadImageDataUrl(spec.previewImage),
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
        gap: 44,
        padding: "58px 68px",
        backgroundColor: C.bg,
        backgroundImage: `radial-gradient(52% 76% at 80% 50%, rgba(1, 63, 233, 0.42), transparent 72%), radial-gradient(46% 58% at 14% 18%, rgba(1, 63, 233, 0.24), transparent 70%), linear-gradient(${C.grid} 1px, transparent 1px), linear-gradient(90deg, ${C.grid} 1px, transparent 1px)`,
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
          maxWidth: 570,
          paddingBlock: 6,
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
          <div style={{ display: "flex", color: C.accent, fontWeight: 500 }}>{spec.urlLabel}</div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 15,
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: C.accent,
            }}
          >
            {spec.kicker}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 54,
              fontWeight: 600,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            {spec.title}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 21,
              fontWeight: 400,
              lineHeight: 1.44,
              color: C.text2,
            }}
          >
            {spec.summary}
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "row",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 10,
              marginTop: 6,
            }}
          >
            {spec.pills.map((pill) => (
              <div
                key={pill}
                style={{
                  display: "flex",
                  padding: "8px 14px",
                  borderRadius: 9999,
                  border: "1px solid rgba(98, 179, 238, 0.3)",
                  backgroundColor: "rgba(12, 16, 24, 0.88)",
                  fontSize: 14,
                  fontWeight: 500,
                  color: "#ffffff",
                  whiteSpace: "nowrap",
                }}
              >
                {pill}
              </div>
            ))}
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
              width: 42,
              height: 42,
              borderRadius: 9999,
              overflow: "hidden",
              border: "2px solid rgba(98, 179, 238, 0.55)",
              backgroundColor: "#0c1018",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={portraitSrc}
              alt=""
              width={42}
              height={48}
              style={{ width: 42, height: 48 }}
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
          width: 448,
          padding: 14,
          borderRadius: 20,
          border: "1px solid rgba(98, 179, 238, 0.32)",
          backgroundColor: "rgba(10, 14, 22, 0.92)",
          boxShadow: "0 24px 64px rgba(1, 63, 233, 0.35)",
          gap: 14,
          flexShrink: 0,
        }}
      >
        <div
          style={{
            display: "flex",
            width: 420,
            height: 263,
            borderRadius: 12,
            overflow: "hidden",
            border: "1px solid rgba(244, 247, 252, 0.1)",
            backgroundColor: "#05070c",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={previewSrc}
            alt=""
            width={420}
            height={263}
            style={{ width: 420, height: 263 }}
          />
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "2px 6px 4px",
            fontSize: 13,
            color: C.text3,
          }}
        >
          <div style={{ display: "flex", color: C.text2, fontWeight: 500 }}>{spec.stackLabel}</div>
          <div style={{ display: "flex", color: C.accent, fontWeight: 600 }}>Read case study →</div>
        </div>
      </div>
    </div>,
    fonts.length ? { ...OG_SIZE, fonts } : OG_SIZE,
  );
}
