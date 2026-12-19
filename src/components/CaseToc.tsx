"use client";

import { useEffect, useState } from "react";

export type CaseTocItem = { id: string; label: string };

/** Sticky section TOC + reading progress percentage for long-form case studies. */
export function CaseToc({ items }: { items: readonly CaseTocItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    sections.forEach((el) => io.observe(el));

    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setProgress(100);
        return;
      }
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / scrollable) * 100)));
      setProgress(pct);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [items]);

  return (
    <nav className="case-toc" aria-label="On this page">
      <ol className="case-toc-list">
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} aria-current={active === item.id ? "location" : undefined}>
              {item.label}
            </a>
          </li>
        ))}
      </ol>
      <p className="case-progress" aria-live="off">
        <span>{progress}%</span>
        <span className="case-progress-origin">London · Lagos</span>
      </p>
    </nav>
  );
}
