"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { site } from "@/data/site";

type CommandAction =
  | { kind: "route"; href: string; external?: boolean }
  | { kind: "theme" }
  | { kind: "copy"; text: string; notice: string };

type Command = {
  id: string;
  group: "Navigate" | "Case studies & tools" | "Actions";
  label: string;
  hint?: string;
  keywords: string;
  action: CommandAction;
};

const GROUPS: Command["group"][] = ["Case studies & tools", "Navigate", "Actions"];

const COMMANDS: readonly Command[] = [
  {
    id: "swoopagent",
    group: "Case studies & tools",
    label: "SwoopAgent case study",
    hint: "Act",
    keywords: "swoopagent claude trading agent base safety layer idempotency",
    action: { kind: "route", href: "/work/swoopagent" },
  },
  {
    id: "midnight-mcp",
    group: "Case studies & tools",
    label: "Midnight MCP server case study",
    hint: "Verify",
    keywords: "midnight mcp server compiler gate compact downloads",
    action: { kind: "route", href: "/work/midnight-mcp" },
  },
  {
    id: "agent-lookout",
    group: "Case studies & tools",
    label: "Agent Lookout case study",
    hint: "Observe",
    keywords: "agent lookout claude code codex observability dashboard npm",
    action: { kind: "route", href: "/work/agent-lookout" },
  },
  {
    id: "ai-readiness",
    group: "Case studies & tools",
    label: "AI readiness check",
    hint: "Tool",
    keywords: "ai readiness check tool llms txt robots structured data",
    action: { kind: "route", href: "/tools/ai-readiness" },
  },
  {
    id: "feed",
    group: "Case studies & tools",
    label: "Social & updates feed",
    hint: "/feed",
    keywords: "feed socials youtube instagram linkedin github blog updates videos",
    action: { kind: "route", href: "/feed" },
  },
  {
    id: "speaker-profile",
    group: "Case studies & tools",
    label: "Speaker profile & press kit",
    hint: "/speaker",
    keywords: "speaker profile bio headshot press kit organisers conference talks",
    action: { kind: "route", href: "/speaker" },
  },
  {
    id: "work",
    group: "Navigate",
    label: "Projects",
    keywords: "projects work harness builds",
    action: { kind: "route", href: "/#work" },
  },
  {
    id: "talks",
    group: "Navigate",
    label: "Talks & workshops",
    keywords: "talks workshops stage videos speaking keynote",
    action: { kind: "route", href: "/#talks" },
  },
  {
    id: "experience",
    group: "Navigate",
    label: "Experience & recommendations",
    keywords: "experience midnight axelar mara luna resume career",
    action: { kind: "route", href: "/#experience" },
  },
  {
    id: "writing",
    group: "Navigate",
    label: "Writing",
    keywords: "writing articles tutorials techcabal devto freecodecamp blog",
    action: { kind: "route", href: "/#writing" },
  },
  {
    id: "recognition",
    group: "Navigate",
    label: "Recognition & press",
    keywords: "recognition press business insider businessday technext awards",
    action: { kind: "route", href: "/#recognition" },
  },
  {
    id: "contact",
    group: "Navigate",
    label: "Send message",
    keywords: "contact message email hire form",
    action: { kind: "route", href: "/#contact-form" },
  },
  {
    id: "cv",
    group: "Actions",
    label: "Open CV (PDF)",
    hint: "PDF ↗",
    keywords: "cv resume pdf download",
    action: { kind: "route", href: site.resumeUrl, external: true },
  },
  {
    id: "call",
    group: "Actions",
    label: "Book a 30-min call",
    hint: "Calendar ↗",
    keywords: "book call meeting calendar schedule",
    action: { kind: "route", href: site.bookingUrl, external: true },
  },
  {
    id: "theme",
    group: "Actions",
    label: "Toggle dark / light theme",
    hint: "Theme",
    keywords: "theme dark light mode appearance switch",
    action: { kind: "theme" },
  },
  {
    id: "copy-url",
    group: "Actions",
    label: "Copy portfolio URL",
    hint: "idrisolubisi.com",
    keywords: "copy url link share portfolio",
    action: { kind: "copy", text: site.url, notice: "Copied idrisolubisi.com" },
  },
  {
    id: "copy-speaker-url",
    group: "Actions",
    label: "Copy speaker profile URL",
    hint: "idrisolubisi.com/speaker",
    keywords: "copy speaker url link share press kit organisers",
    action: {
      kind: "copy",
      text: `${site.url}/speaker`,
      notice: "Copied idrisolubisi.com/speaker",
    },
  },
  {
    id: "copy-bio",
    group: "Actions",
    label: "Copy short speaker bio",
    hint: "Organisers",
    keywords: "copy speaker bio intro press organisers",
    action: { kind: "copy", text: site.shortBio, notice: "Copied speaker bio" },
  },
  {
    id: "llms",
    group: "Actions",
    label: "View llms.txt",
    hint: "AI index",
    keywords: "llms txt markdown ai agent summary",
    action: { kind: "route", href: "/llms.txt", external: true },
  },
];

/** Lightweight zero-dependency ⌘K / Ctrl+K command palette for keyboard-first navigation. */
export function CommandPalette() {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [notice, setNotice] = useState("");

  const close = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  const openPalette = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    setNotice("");
    setQuery("");
    setActiveIndex(0);
    setOpen(true);
    if (!dialog.open) dialog.showModal();
    requestAnimationFrame(() => inputRef.current?.focus());
  }, []);

  const execute = useCallback(
    async (cmd: Command) => {
      const { action } = cmd;
      if (action.kind === "theme") {
        const root = document.documentElement;
        const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
        if (next === "light") root.setAttribute("data-theme", "light");
        else root.removeAttribute("data-theme");
        try {
          localStorage.setItem("theme", next);
        } catch {
          /* storage unavailable */
        }
        close();
        return;
      }

      if (action.kind === "copy") {
        try {
          await navigator.clipboard.writeText(action.text);
          setNotice(action.notice);
          window.setTimeout(() => close(), 650);
        } catch {
          close();
        }
        return;
      }

      close();
      if (action.external) {
        window.open(action.href, "_blank", "noopener,noreferrer");
        return;
      }
      if (action.href.startsWith("/#") && window.location.pathname === "/") {
        const target = document.getElementById(action.href.slice(2));
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
          window.history.replaceState(null, "", action.href);
          return;
        }
      }
      router.push(action.href);
    },
    [close, router],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMMANDS;
    return COMMANDS.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.keywords.includes(q) ||
        (cmd.hint?.toLowerCase().includes(q) ?? false),
    );
  }, [query]);

  const safeIndex = filtered.length ? Math.min(activeIndex, filtered.length - 1) : 0;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialogRef.current?.open) close();
        else openPalette();
      }
    };
    const onCustomOpen = () => openPalette();
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, [close, openPalette]);

  return (
    <dialog
      ref={dialogRef}
      className="cmdk-dialog"
      aria-label="Quick navigation"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) close();
      }}
    >
      {open && (
        <div className="cmdk-panel">
          <div className="cmdk-search">
            <svg
              className="cmdk-search-icon"
              viewBox="0 0 16 16"
              width="15"
              height="15"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="7" cy="7" r="4.8" stroke="currentColor" strokeWidth="1.4" />
              <path
                d="M10.7 10.7L14 14"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
            <input
              ref={inputRef}
              type="text"
              className="cmdk-input"
              placeholder="Jump to a section, case study, or action…"
              aria-label="Search commands"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={(event) => {
                if (event.key === "ArrowDown") {
                  event.preventDefault();
                  setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
                } else if (event.key === "ArrowUp") {
                  event.preventDefault();
                  setActiveIndex((i) =>
                    filtered.length ? (i - 1 + filtered.length) % filtered.length : 0,
                  );
                } else if (event.key === "Enter" && filtered[safeIndex]) {
                  event.preventDefault();
                  void execute(filtered[safeIndex]);
                }
              }}
            />
            <button type="button" className="cmdk-esc" onClick={close} aria-label="Close">
              ESC
            </button>
          </div>

          <div className="cmdk-body" role="listbox" aria-label="Commands">
            {notice ? (
              <p className="cmdk-notice" role="status">
                {notice}
              </p>
            ) : filtered.length === 0 ? (
              <p className="cmdk-empty">No matching commands for “{query}”.</p>
            ) : (
              GROUPS.map((group) => {
                const items = filtered.filter((item) => item.group === group);
                if (!items.length) return null;
                return (
                  <div key={group} className="cmdk-group">
                    <p className="cmdk-group-label">{group}</p>
                    <ul className="cmdk-list">
                      {items.map((item) => {
                        const idx = filtered.indexOf(item);
                        const active = idx === safeIndex;
                        return (
                          <li key={item.id}>
                            <button
                              type="button"
                              role="option"
                              aria-selected={active}
                              className="cmdk-item"
                              data-active={active || undefined}
                              onMouseEnter={() => setActiveIndex(idx)}
                              onClick={() => void execute(item)}
                            >
                              <span className="cmdk-item-label">{item.label}</span>
                              {item.hint && <span className="cmdk-item-hint">{item.hint}</span>}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })
            )}
          </div>

          <div className="cmdk-foot" aria-hidden="true">
            <span>↑↓ navigate</span>
            <span>↵ select</span>
            <span>esc close</span>
          </div>
        </div>
      )}
    </dialog>
  );
}

/** Subtle desktop-only ⌘K trigger button for the header. */
export function CommandTrigger() {
  return (
    <button
      type="button"
      className="cmdk-trigger"
      aria-label="Open quick navigation (Command K)"
      onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
    >
      <kbd>⌘K</kbd>
    </button>
  );
}
