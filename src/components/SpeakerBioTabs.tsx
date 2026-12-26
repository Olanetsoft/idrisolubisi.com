"use client";

import { useEffect, useState } from "react";
import { countWords, type SpeakerBio } from "@/data/speaker";
import { CopyButton } from "./CopyCommand";

type BioTabId = SpeakerBio["id"] | "all";

const VALID_TABS: readonly BioTabId[] = ["oneliner", "short", "medium", "full", "stage", "all"];

/**
 * URL-synced length picker (?bio=short|medium|full|stage|all) so organisers
 * see one clean bio at a time, can copy it in one click, and can share a direct
 * link to any bio tier. Print styles expand all bios cleanly on paper/PDF.
 */
export function SpeakerBioTabs({ bios }: { bios: readonly SpeakerBio[] }) {
  const [selected, setSelected] = useState<BioTabId>("short");

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("bio") as BioTabId | null;
    if (param && VALID_TABS.includes(param)) {
      const frame = requestAnimationFrame(() => setSelected(param));
      return () => cancelAnimationFrame(frame);
    }
  }, []);

  function selectTab(next: BioTabId) {
    setSelected(next);
    const url = new URL(window.location.href);
    if (next === "short") url.searchParams.delete("bio");
    else url.searchParams.set("bio", next);
    window.history.replaceState(null, "", url);
  }

  return (
    <div className="speaker-bios">
      <div className="speaker-bio-tabs" role="tablist" aria-label="Bio lengths">
        {bios.map((bio) => {
          const words = countWords(bio.paragraphs);
          const isActive = selected === bio.id;
          return (
            <button
              key={bio.id}
              type="button"
              role="tab"
              id={`tab-bio-${bio.id}`}
              aria-selected={isActive}
              aria-controls={`panel-bio-${bio.id}`}
              className="speaker-bio-tab"
              data-active={isActive || undefined}
              onClick={() => selectTab(bio.id)}
            >
              <span>{bio.label}</span>
              <span className="speaker-bio-count">{words}w</span>
            </button>
          );
        })}
        <button
          type="button"
          role="tab"
          id="tab-bio-all"
          aria-selected={selected === "all"}
          className="speaker-bio-tab"
          data-active={selected === "all" || undefined}
          onClick={() => selectTab("all")}
        >
          <span>All</span>
        </button>
      </div>

      <div className="speaker-bio-stack">
        {bios.map((bio) => {
          const words = countWords(bio.paragraphs);
          const visible = selected === "all" || selected === bio.id;
          const plainText = bio.paragraphs.join("\n\n");
          return (
            <div
              key={bio.id}
              id={`panel-bio-${bio.id}`}
              role="tabpanel"
              aria-labelledby={`tab-bio-${bio.id}`}
              className="speaker-card speaker-bio-card"
              data-hidden={!visible || undefined}
            >
              <div className="speaker-card-head">
                <div className="speaker-card-title-group">
                  <h3 className="speaker-card-title">{bio.label}</h3>
                  <p className="speaker-card-meta">
                    <span>{words} words</span>
                    <span>{bio.usage}</span>
                  </p>
                </div>
                <CopyButton value={plainText} label={`Copy ${bio.label.toLowerCase()}`} />
              </div>
              <div className="speaker-bio-body">
                {bio.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Triggers the browser print / Save as PDF dialog for organisers who prefer a PDF sheet. */
export function SpeakerPrintButton({ className = "copy-button" }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.print()}
      aria-label="Print or save speaker profile as PDF"
    >
      Save PDF
    </button>
  );
}
