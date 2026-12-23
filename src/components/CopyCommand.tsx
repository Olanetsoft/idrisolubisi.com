"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Copy text to the clipboard. Uses the Clipboard API, and falls back to a
 * hidden textarea for in-app browsers that block it (LinkedIn on Android, for
 * example). Returns whether the copy worked.
 */
async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    area.remove();
    return ok;
  }
}

type CopyState = "idle" | "copied" | "failed";

/** Shows "Copied" (or "Copy failed") for a moment, cancelling any previous timer. */
function useCopyState(): [CopyState, (next: "copied" | "failed") => void] {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  const flash = (next: "copied" | "failed") => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    setState(next);
    timer.current = window.setTimeout(() => {
      timer.current = null;
      setState("idle");
    }, 1600);
  };
  return [state, flash];
}

/** A small "Copy" button for a value shown next to it, such as an email address. */
export function CopyButton({
  value,
  label,
  text = "Copy",
  className = "copy-button",
}: {
  value: string;
  label: string;
  text?: string;
  className?: string;
}) {
  const [state, flash] = useCopyState();
  const copied = state === "copied";
  return (
    <>
      <button
        type="button"
        className={className}
        data-copied={copied || undefined}
        aria-label={label}
        onClick={async () => {
          flash((await copyText(value)) ? "copied" : "failed");
        }}
      >
        {copied ? "Copied" : state === "failed" ? "Copy failed" : text}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Copied to clipboard" : state === "failed" ? "Could not copy to clipboard" : ""}
      </span>
    </>
  );
}
