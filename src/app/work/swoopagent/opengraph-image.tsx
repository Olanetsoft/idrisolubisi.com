import { swoopagent } from "@/data/swoopagent";
import { OG_SIZE, renderCaseOgImage } from "@/lib/og-case";

export const alt = `${swoopagent.title} case study · Idris Olubisi`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function SwoopAgentOpenGraphImage() {
  return renderCaseOgImage({
    urlLabel: "idrisolubisi.com/work/swoopagent",
    kicker: "01 ACT · CASE STUDY",
    title: "SwoopAgent",
    summary:
      "Claude trading agent on Base where the agent proposes and plain backend code checks, signs, and executes every trade.",
    pills: ["Close to 100 users", "Redis idempotency", "Receipt checks"],
    previewImage: "images/work/swoopagent-card.jpg",
    stackLabel: "TypeScript · PostgreSQL · Redis · Base",
  });
}
