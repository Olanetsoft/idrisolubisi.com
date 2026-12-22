import Link from "next/link";

const STUDIES = [
  {
    key: "swoopagent",
    step: "01 Act",
    title: "SwoopAgent",
    href: "/work/swoopagent",
    note: "Claude trading agent behind a backend safety layer",
  },
  {
    key: "midnight-mcp",
    step: "02 Verify",
    title: "Midnight MCP server",
    href: "/work/midnight-mcp",
    note: "Code search and compile gate for AI coding assistants",
  },
  {
    key: "agent-lookout",
    step: "03 Observe",
    title: "Agent Lookout",
    href: "/work/agent-lookout",
    note: "Local observability dashboard for parallel AI agents",
  },
] as const;

export type StudyKey = (typeof STUDIES)[number]["key"];

/** Guided Previous / Next navigation across the 3-act Agent Harness case studies. */
export function CasePager({ current }: { current: StudyKey }) {
  const index = STUDIES.findIndex((s) => s.key === current);
  const prev = index > 0 ? STUDIES[index - 1] : null;
  const next = index < STUDIES.length - 1 ? STUDIES[index + 1] : null;

  return (
    <nav className="case-pager" aria-label="More case studies">
      {prev ? (
        <Link className="case-pager-card case-pager-card--prev" href={prev.href}>
          <span className="case-pager-dir">
            <span className="case-pager-arrow" aria-hidden="true">
              ←
            </span>{" "}
            Previous · {prev.step}
          </span>
          <span className="case-pager-title">{prev.title}</span>
          <span className="case-pager-note">{prev.note}</span>
        </Link>
      ) : (
        <span className="case-pager-spacer" aria-hidden="true" />
      )}
      {next && (
        <Link className="case-pager-card case-pager-card--next" href={next.href}>
          <span className="case-pager-dir">
            Next · {next.step}{" "}
            <span className="case-pager-arrow" aria-hidden="true">
              →
            </span>
          </span>
          <span className="case-pager-title">{next.title}</span>
          <span className="case-pager-note">{next.note}</span>
        </Link>
      )}
    </nav>
  );
}
