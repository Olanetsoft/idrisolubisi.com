import { agentLookout } from "@/data/agent-lookout";
import { OG_SIZE, renderCaseOgImage } from "@/lib/og-case";

export const alt = `${agentLookout.title} case study · Idris Olubisi`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function AgentLookoutOpenGraphImage() {
  return renderCaseOgImage({
    urlLabel: "idrisolubisi.com/work/agent-lookout",
    kicker: "03 OBSERVE · CASE STUDY",
    title: "Agent Lookout",
    summary:
      "Local observability dashboard for Claude Code and Codex sessions showing which agent needs approval and jumping straight to its window.",
    pills: ["1,100+ wk-1 npm", "Claude Code & Codex", "Local CLI"],
    previewImage: "images/work/agent-lookout.jpg",
    stackLabel: "TypeScript · React · Electron · MCP",
  });
}
