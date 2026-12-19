"use client";

import { useEffect, useState } from "react";

function formatLondonTime(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
    .format(date)
    .toLowerCase();
}

/** Live local time in London, updated quietly every 30 seconds after hydration. */
export function LondonClock({ prefix = "" }: { prefix?: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setTime(formatLondonTime(new Date()));
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  if (!time) return null;
  return (
    <span className="london-time" aria-label={`Local time in London: ${time}`}>
      {prefix}
      {time}
    </span>
  );
}
