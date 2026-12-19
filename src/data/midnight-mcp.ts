/**
 * The Midnight MCP server case study (/work/midnight-mcp).
 * Every fact comes strictly from src/data/projects.ts, src/data/experience.ts
 * and src/data/writing.ts. Past tense throughout; no em-dashes.
 */

export const midnightMcp = {
  path: "/work/midnight-mcp",
  title: "Midnight MCP server",
  description:
    "Case study: an open-source MCP server built in a weekend that gave AI coding assistants Midnight code search and a hosted Compact compile check (10,000+ downloads, 11,900+ tool calls).",
  published: "2026-12-19",
  lede: "An MCP server, built in a weekend, that let AI coding assistants search Midnight documentation and compile Compact contracts before answering. It reached 10,000+ downloads and 11,900+ agent tool calls.",
  facts: [
    { label: "Role", value: "Creator and sole maintainer" },
    { label: "Adoption", value: "10,000+ downloads, 11,900+ agent tool calls" },
    { label: "Stack", value: "TypeScript, MCP, Hono, Cloudflare Workers, Vectorize, OpenAI API" },
    { label: "Status", value: "Wound down in 2026 after official tooling launched" },
  ],
  problem:
    "Developers building on Midnight were asking AI coding assistants to write Compact smart contracts, and the assistants were returning confident code that failed to compile. Compact was new enough that base models had sparse training data and guessed syntax that did not exist.",
  how: "The server connected coding assistants such as Claude and Cursor to two capabilities over the Model Context Protocol: semantic search over Midnight code and documentation indexed in Cloudflare Vectorize, and a hosted Compact compiler API (Compact Playground) acting as a verification gate.",
  points: [
    {
      title: "Retrieval grounded the model in real examples",
      body: "Running search on Cloudflare Workers with Vectorize gave assistants direct access to current Midnight syntax, SDK patterns and contract examples instead of relying on stale model weights.",
    },
    {
      title: "A compile check turned guesses into verified code",
      body: "Search alone still let assistants stitch valid fragments together incorrectly. Wiring Compact Playground behind an MCP tool let the assistant compile its own output, read compiler diagnostics and fix errors before answering the developer.",
    },
    {
      title: "Shipped fast, then graduated into official tooling",
      body: "Built in a weekend and published on npm, the server crossed 10,000+ downloads and 11,900+ agent tool calls. In 2026 Midnight standardised on two official tools, Kapa MCP and Midnight Expert, and the server was wound down.",
    },
  ],
  links: {
    github: "https://github.com/Olanetsoft/midnight-mcp",
    npm: "https://www.npmjs.com/package/midnight-mcp",
    article:
      "https://dev.to/devsofmidnight/midnight-mcp-ai-assisted-development-for-compact-smart-contracts-37i",
  },
};
