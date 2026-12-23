"use client";

import { useState } from "react";
import { countWords, type SpeakerBio } from "@/data/speaker";
import { CopyButton } from "./CopyCommand";

type BioTabId = SpeakerBio["id"] | "all";

/**
 * Interactive length picker for speaker bios so event organisers can grab the
 * exact length they need (programme, website, press, or MC stage intro) in one
 * click, or view all bios together. Print styles always show every bio cleanly.
 */
export function SpeakerBioTabs({ bios }: { bios: readonly SpeakerBio[] }) {
  const [selected, setSelected] = useState<BioTabId>("short");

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
              onClick={() => setSelected(bio.id)}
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
          onClick={() => setSelected("all")}
        >
          <span>All lengths</span>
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
                  <span className="speaker-bio-badge">{bio.badge}</span>
                  <p className="speaker-card-meta">
                    <span>{words} words</span>
                    <span aria-hidden="true">·</span>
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
