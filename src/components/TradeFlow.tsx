"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { flowNodes, flowScenarios, type FlowNode } from "@/data/swoopagent";

/** How long each step stays lit before the next one. */
const STEP_MS = 1100;

/**
 * SwoopAgent's trade path as a small diagram you can play: pick a case and
 * the parts of the system light up in order while the steps are written out
 * below. It plays the first case once when it scrolls into view. Before any
 * script runs (and with reduced motion, and on phones), each case shows all its steps at
 * once; without script the first case is shown and the buttons are hidden.
 */
export function TradeFlow() {
  const [scenario, setScenario] = useState(0);
  const [shown, setShown] = useState(flowScenarios[0].steps.length);
  const root = useRef<HTMLElement>(null);
  const timer = useRef(0);
  const announceFrame = useRef(0);
  const scenarioRef = useRef(0);
  const reduced = useRef(false);
  // What a screen reader hears: only after a press, never for the autoplay.
  const [said, setSaid] = useState("");

  const play = useCallback((index: number, pressed = false) => {
    window.clearTimeout(timer.current);
    window.cancelAnimationFrame(announceFrame.current);
    const currentScenario = flowScenarios[index];
    const steps = currentScenario.steps;
    scenarioRef.current = index;
    setScenario(index);
    // Announce the full scenario trace once on press instead of firing rapid
    // live-region updates every 1.1s that clip mid-sentence in screen readers.
    if (pressed) {
      const summary = `${currentScenario.label}. ${steps.map((s) => s.text).join(" ")}`;
      setSaid("");
      announceFrame.current = window.requestAnimationFrame(() => setSaid(summary));
    }
    if (reduced.current) {
      setShown(steps.length);
      return;
    }
    let count = 1;
    setShown(count);
    const next = () => {
      count += 1;
      setShown(count);
      if (count < steps.length) timer.current = window.setTimeout(next, STEP_MS);
    };
    timer.current = window.setTimeout(next, STEP_MS);
  }, []);

  useEffect(() => {
    // Phones show each case whole: playing it step by step would light boxes
    // above the fold while the steps appear below it.
    const mq = window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 759px)");
    const sync = () => {
      reduced.current = mq.matches;
      if (mq.matches) {
        window.clearTimeout(timer.current);
        setShown(flowScenarios[scenarioRef.current].steps.length);
      }
    };
    sync();
    mq.addEventListener("change", sync);
    const el = root.current;
    let seen: IntersectionObserver | null = null;
    if (el && !reduced.current) {
      seen = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          seen?.disconnect();
          play(0);
        },
        { threshold: 0.6 },
      );
      seen.observe(el);
    }
    return () => {
      mq.removeEventListener("change", sync);
      seen?.disconnect();
      window.clearTimeout(timer.current);
      window.cancelAnimationFrame(announceFrame.current);
    };
  }, [play]);

  const steps = flowScenarios[scenario].steps.slice(0, shown);
  const current = steps[steps.length - 1];
  const visited = new Set(steps.map((s) => s.node));
  const stateOf = (node: FlowNode) => {
    if (current?.node === node) return current.tone === "block" ? "blocked" : "active";
    return visited.has(node) ? "visited" : undefined;
  };

  return (
    <figure ref={root} className="flow" aria-labelledby="flow-caption">
      <div className="flow-controls" role="group" aria-label="Cases">
        {flowScenarios.map((s, i) => (
          <button
            key={s.id}
            type="button"
            className="flow-button"
            aria-pressed={i === scenario}
            onClick={() => play(i, true)}
          >
            {s.label}
          </button>
        ))}
      </div>
      <ol className="flow-nodes" aria-label="Parts of the system">
        {flowNodes.map((n) => {
          const state = stateOf(n.id);
          return (
            <li
              key={n.id}
              className="flow-node"
              data-node={n.id}
              data-state={state}
              aria-current={state === "active" || state === "blocked" ? "step" : undefined}
            >
              <span className="flow-kicker">
                {n.kicker}
                <span className="sr-only">: </span>
              </span>
              <span className="flow-name">{n.name}</span>
            </li>
          );
        })}
      </ol>
      <ol className="flow-trace" aria-label="Trade steps">
        {steps.map((s, i) => (
          <li key={`${scenario}-${i}`} data-tone={s.tone}>
            <span className="flow-num" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span>{s.text}</span>
          </li>
        ))}
      </ol>
      <p className="sr-only" aria-live="polite">
        {said}
      </p>
      <figcaption id="flow-caption" className="flow-caption">
        How a trade moved through SwoopAgent. Pick a case to see each step.
      </figcaption>
    </figure>
  );
}
