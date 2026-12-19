/**
 * The SwoopAgent case study (/work/swoopagent).
 * Every fact is from the private repo, CVs, or the owner. Past tense: built
 * in February 2026, close to 100 users traded real funds, paused since
 * February 2026. Never publish wallet, key, auth or endpoint details. No em-dashes.
 */

export const swoopagent = {
  path: "/work/swoopagent",
  title: "SwoopAgent",
  description:
    "Case study: a Claude trading agent on Base where close to 100 users traded real funds, built solo in February 2026 with backend idempotency, receipt verification, optimistic locking, and an independent safety loop.",
  published: "2026-10-30",
  lede: "A Claude agent that traded newly launched tokens on Base with real money for close to 100 users before being paused in February 2026. I built it alone in under three weeks around one rule: the agent proposes, and plain backend code checks, signs, and executes every trade.",
  facts: [
    { label: "Role", value: "Sole engineer: backend, agent, dashboard" },
    { label: "Built", value: "February 2026" },
    { label: "Usage", value: "Close to 100 users trading real funds; paused since February" },
    { label: "Agent", value: "Claude on OpenClaw" },
    { label: "Stack", value: "TypeScript, Next.js, PostgreSQL, Redis, Docker, 0x on Base" },
  ],
  what: "The agent watched new token launches, scored each one against a checklist, and traded the few that passed, within risk limits set from a web dashboard and Telegram where users could also chat with it.",
  how: "The agent could only propose. A buy went to the backend, which ran its own checks again at execution time, enforced Redis idempotency keys, signed the trade, swapped through 0x, and waited for the on-chain receipt before writing anything to PostgreSQL. The agent never held a key.",
  hard: [
    {
      title: "Stopping duplicate buys with idempotency",
      body: "When a retry or overlapping trigger proposed the same token twice before the first trade settled, the agent could queue a duplicate buy. I added Redis idempotency keys and pre-execution duplicate checks in the backend so each buy proposal executed once, writing the trade and open position together in a single database transaction.",
    },
    {
      title: "Eliminating phantom sells with receipt checks and optimistic locking",
      body: "An exit could be recorded before chain confirmation or fired twice when the 30-second safety loop overlapped with a manual or retry sell, leaving phantom closes. Sells skipped buy limits so exits were never blocked, retried with higher slippage on revert, and counted only after the on-chain receipt confirmed, closing a position only if it was still open via an optimistic-lock mutex in the same database transaction.",
    },
    {
      title: "Safety could not depend on the model",
      body: "A backend loop repriced every open position every 30 seconds, enforced stop-losses and staged take-profits, and sold anything whose price had gone stale for 30 minutes, even with the agent down. A daily -15% circuit breaker stopped new buys after a bad day while keeping exits open.",
    },
  ],
};

/** One step of a scenario in the trade diagram, lighting one part of the system. */
export type FlowNode = "agent" | "checks" | "swap" | "record" | "loop";
export type FlowStep = { node: FlowNode; text: string; tone?: "pass" | "block" | "retry" };

/** The parts of the system, in the order the diagram draws them. */
export const flowNodes: { id: FlowNode; kicker: string; name: string }[] = [
  { id: "agent", kicker: "Agent", name: "Claude proposes" },
  { id: "checks", kicker: "Backend", name: "Checks every buy" },
  { id: "swap", kicker: "Backend", name: "Signs and swaps" },
  { id: "record", kicker: "Database", name: "Records on receipt" },
  { id: "loop", kicker: "Every 30 seconds", name: "Safety loop" },
];

/** What the diagram can play. The first one is shown, finished, before any script runs. */
export const flowScenarios: { id: string; label: string; steps: FlowStep[] }[] = [
  {
    id: "buy",
    label: "A buy that passes",
    steps: [
      { node: "agent", text: "The agent proposes a buy of a new token that passed its checklist." },
      {
        node: "checks",
        text: "The backend checks it again: Redis idempotency key, position size, open positions, daily spend, contract security, and the circuit breaker.",
        tone: "pass",
      },
      { node: "swap", text: "It signs the trade and swaps USDC for the token through 0x." },
      {
        node: "record",
        text: "The receipt confirms on-chain. The position and the trade are written in one transaction.",
        tone: "pass",
      },
    ],
  },
  {
    id: "dup",
    label: "A duplicate buy",
    steps: [
      {
        node: "agent",
        text: "A retry proposes the same token a second time before the first trade settles.",
      },
      {
        node: "checks",
        text: "Blocked: the Redis idempotency key and active-position check catch the duplicate buy. No money moves.",
        tone: "block",
      },
    ],
  },
  {
    id: "drop",
    label: "The price falls",
    steps: [
      {
        node: "loop",
        text: "The safety loop reprices every open position. This one is past its stop-loss. The agent is not involved.",
      },
      { node: "checks", text: "Sells skip the limits, so an exit is never blocked.", tone: "pass" },
      { node: "swap", text: "The swap reverts. It retries with more slippage.", tone: "retry" },
      { node: "swap", text: "The second attempt goes through." },
      {
        node: "record",
        text: "The receipt confirms on-chain. An optimistic-lock mutex closes the position only if it is still open, preventing phantom or double sells.",
        tone: "pass",
      },
    ],
  },
  {
    id: "day",
    label: "A bad day",
    steps: [
      { node: "agent", text: "The agent proposes another buy." },
      {
        node: "checks",
        text: "Blocked: today’s trades are down by 15% of the daily spend limit, so the circuit breaker stops new buys until tomorrow. Sells still go through.",
        tone: "block",
      },
    ],
  },
];
