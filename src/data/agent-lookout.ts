/**
 * The Agent Lookout case study (/work/agent-lookout).
 * Every fact comes strictly from src/data/projects.ts and start-here.md.
 * No em-dashes.
 */

export const agentLookout = {
  path: "/work/agent-lookout",
  title: "Agent Lookout",
  description:
    "Case study: an open-source local dashboard for Claude Code and Codex sessions that flags which agent needs approval, shows what it is asking, and jumps straight to the right VS Code window or tmux pane (1,100+ first-week npm downloads).",
  published: "2026-12-19",
  lede: "A local observability dashboard for the Claude Code and Codex sessions running on a machine. It shows which sessions are waiting for approval, what they are asking, and jumps straight to the right window. 1,100+ npm downloads in its first week.",
  facts: [
    { label: "Role", value: "Creator and sole maintainer" },
    { label: "Shipped", value: "October 2026" },
    {
      label: "Adoption",
      value: "1,100+ npm downloads in week 1",
      href: "https://npm-stat.com/charts.html?package=agent-lookout&from=2026-10-06",
    },
    { label: "Stack", value: "TypeScript, React, Vite, Node.js, Electron, MCP" },
  ] as readonly { label: string; value: string; href?: string }[],
  problem:
    "Running multiple AI coding agents in parallel across editors and terminals breaks flow: one session silently blocks waiting for a shell approval or a clarifying question while you are looking at another window, burning minutes of idle wait time without alerting you.",
  how: "Agent Lookout watches local Claude Code and Codex sessions on the machine and surfaces them on one clean screen, separating working sessions from sessions waiting on human input and exposing the exact prompt or approval request.",
  points: [
    {
      title: "Human-in-the-loop visibility without tab hunting",
      body: "Instead of cycling through open VS Code windows and terminal splits to check whether an agent finished or stalled, one screen flags every waiting session alongside what it is asking.",
    },
    {
      title: "Direct window and pane focus",
      body: "Clicking a waiting session jumps straight to the matching VS Code window or tmux pane so approving a tool call or answering a question takes one click.",
    },
    {
      title: "Zero-setup local distribution",
      body: "Packaged as an open-source CLI and desktop app (`npx agent-lookout`), crossing 1,100+ npm downloads in its first week after launch in October 2026.",
    },
  ],
  command: "npx agent-lookout",
  links: {
    site: "https://agent-lookout.vercel.app",
    github: "https://github.com/Olanetsoft/agent-lookout",
    npm: "https://www.npmjs.com/package/agent-lookout",
    npmStats: "https://npm-stat.com/charts.html?package=agent-lookout&from=2026-10-06",
  },
};
