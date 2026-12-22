"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Report, Status } from "@/lib/ai-readiness";
import { CopyButton } from "./CopyCommand";

const LABEL: Record<Status, string> = { pass: "Pass", warn: "Worth a look", fail: "Needs work" };
const SAMPLE_SITE = "idrisolubisi.com";
const CHECK_PREVIEW = [
  { name: "llms.txt", note: "Machine-readable site map" },
  { name: "No-JS HTML", note: "Content visible before scripts" },
  { name: "Structured data", note: "JSON-LD entities & schema" },
  { name: "AI crawlers", note: "robots.txt agent access" },
  { name: "Sitemap", note: "XML discovery index" },
] as const;

type State =
  | { kind: "idle" }
  | { kind: "checking"; site: string }
  | { kind: "error"; message: string; field: boolean }
  | { kind: "done"; report: Report; shareUrl: string };

/**
 * The form and results of /tools/ai-readiness. It asks /api/ai-check (a
 * Netlify function) about one site and lists what an AI agent would find.
 * The address goes into ?url= so a result can be shared, and opening such a
 * link runs the check again.
 */
export function ReadinessCheck() {
  const [value, setValue] = useState("");
  const [state, setState] = useState<State>({ kind: "idle" });
  const results = useRef<HTMLHeadingElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const busy = useRef(false);

  const run = useCallback(async (input: string) => {
    if (busy.current) return;
    // An error sends focus back to the field, where it can be fixed.
    const failed = (message: string, inField: boolean) => {
      setState({ kind: "error", message, field: inField });
      requestAnimationFrame(() => field.current?.focus());
    };
    const site = input.trim();
    if (!site) {
      failed("Enter a website address, such as example.com.", true);
      return;
    }
    busy.current = true;
    setState({ kind: "checking", site });
    const url = new URL(window.location.href);
    url.searchParams.set("url", site);
    window.history.replaceState(null, "", url);
    try {
      const response = await fetch(`/api/ai-check?url=${encodeURIComponent(site)}`);
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.checks) {
        failed(
          response.status === 429
            ? "That’s a lot of checks in a minute. Try again shortly."
            : (data.error ?? "The check failed. Try again in a minute."),
          response.status === 400,
        );
        return;
      }
      setState({ kind: "done", report: data as Report, shareUrl: url.toString() });
      requestAnimationFrame(() => results.current?.focus());
    } catch {
      failed("The check couldn’t run. Check your connection.", false);
    } finally {
      busy.current = false;
    }
  }, []);

  // A shared link (?url=example.com) fills the form and runs the check once
  // the page has painted.
  useEffect(() => {
    const shared = new URLSearchParams(window.location.search).get("url");
    if (!shared) return;
    const frame = requestAnimationFrame(() => {
      setValue(shared);
      run(shared);
    });
    return () => cancelAnimationFrame(frame);
  }, [run]);

  const passed =
    state.kind === "done" ? state.report.checks.filter((c) => c.status === "pass") : [];
  const describedBy = state.kind === "error" ? "readiness-error readiness-note" : "readiness-note";

  return (
    <div className="readiness">
      <form
        className="readiness-form"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          run(value);
        }}
      >
        <label htmlFor="readiness-url" className="readiness-label">
          Website
        </label>
        <div className="readiness-row">
          <input
            ref={field}
            id="readiness-url"
            name="url"
            className="readiness-input"
            type="text"
            inputMode="url"
            enterKeyHint="go"
            autoComplete="url"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            placeholder="example.com…"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            aria-invalid={state.kind === "error" && state.field ? true : undefined}
            aria-describedby={describedBy}
            required
          />
          {/* Not disabled while checking, so focus stays on it; run() ignores repeats. */}
          <button
            className="btn btn--primary"
            type="submit"
            aria-disabled={state.kind === "checking" ? true : undefined}
          >
            {state.kind === "checking" ? "Checking…" : "Check"}
          </button>
        </div>
        <p id="readiness-note" className="readiness-note">
          Reads only public files from the one site you name. Nothing is stored.
          {state.kind === "idle" && (
            <>
              {" "}
              <button
                type="button"
                className="readiness-sample"
                onClick={() => {
                  setValue(SAMPLE_SITE);
                  run(SAMPLE_SITE);
                }}
              >
                Try <span translate="no">{SAMPLE_SITE}</span>
              </button>
            </>
          )}
        </p>
      </form>

      <div aria-live="polite" className="readiness-status">
        {state.kind === "checking" && <p>Checking {state.site}… usually a few seconds.</p>}
        {state.kind === "error" && (
          <p id="readiness-error" className="readiness-error">
            {state.message}
          </p>
        )}
      </div>

      {state.kind === "idle" && (
        <div className="readiness-preview" aria-label="What this tool checks">
          <p className="readiness-preview-label">Five live checks</p>
          <ul className="readiness-preview-grid">
            {CHECK_PREVIEW.map((item, i) => (
              <li key={item.name} className="readiness-preview-item">
                <span className="readiness-preview-num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="readiness-preview-name">{item.name}</span>
                <span className="readiness-preview-note">{item.note}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {state.kind === "done" && (
        <section className="readiness-results" aria-labelledby="readiness-summary">
          <div className="readiness-results-head">
            <h2 id="readiness-summary" ref={results} tabIndex={-1} className="readiness-summary">
              {state.report.page.replace(/^https?:\/\//, "").replace(/\/$/, "")}: {passed.length} of{" "}
              {state.report.checks.length} checks pass
            </h2>
            <CopyButton value={state.shareUrl} label="Copy shareable results link" />
          </div>
          <ul className="readiness-list">
            {state.report.checks.map((check) => (
              <li key={check.id} className="readiness-item" data-status={check.status}>
                <p className="readiness-head">
                  <span className="readiness-name">
                    {check.label}
                    <span className="sr-only">: </span>
                  </span>
                  <span className="readiness-badge">
                    <span className="readiness-dot" aria-hidden="true" />
                    {LABEL[check.status]}
                  </span>
                </p>
                <p className="readiness-detail">{check.detail}</p>
                <p className="readiness-why">{check.why}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
