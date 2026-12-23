import { midnightMcp } from "@/data/midnight-mcp";
import { OG_SIZE, renderCaseOgImage } from "@/lib/og-case";

export const alt = `${midnightMcp.title} case study · Idris Olubisi`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function MidnightMcpOpenGraphImage() {
  return renderCaseOgImage({
    urlLabel: "idrisolubisi.com/work/midnight-mcp",
    kicker: "02 VERIFY · CASE STUDY",
    title: "Midnight MCP Server",
    summary:
      "Open-source MCP server giving AI coding assistants semantic docs search and a hosted Compact compiler verification gate.",
    pills: ["10,000+ downloads", "11,900+ tool calls", "Compiler gate"],
    previewImage: "images/work/midnight-mcp-card.jpg",
    stackLabel: "TypeScript · MCP · Workers · Vectorize",
  });
}
