import { site } from "@/data/site";

/**
 * Availability summary in Contact, spaced cleanly without separator dots or
 * decorative indicators.
 */
export function StatusLine() {
  return (
    <p className="status-label">
      <span className="status-item status-item--live">Available now</span>
      <span className="status-item">
        <span className="sr-only">, </span>
        {site.location}
      </span>
      <span className="status-item">
        <span className="sr-only">, </span>
        {site.status}
      </span>
    </p>
  );
}
