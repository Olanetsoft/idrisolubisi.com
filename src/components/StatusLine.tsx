import { site } from "@/data/site";
import { LondonClock } from "./LondonClock";

/**
 * "Available now · London (time) · UK Global Talent", shown once, in the hero,
 * short enough for one line on most screens; on narrow phones the last item
 * wraps onto a line of its own. "No sponsorship needed" lives in Contact.
 * The separators are drawn in CSS, so a wrap never leaves a stray dot.
 */
export function StatusLine() {
  return (
    <p className="status-label">
      <span className="live-dot" aria-hidden="true" />
      <span className="status-item">Available now</span>
      <span className="status-item">
        <span className="sr-only">, </span>
        {site.location}
        <LondonClock prefix=" · " />
      </span>
      <span className="status-item">
        <span className="sr-only">, </span>
        {site.status}
      </span>
    </p>
  );
}
