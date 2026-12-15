"use client";

import { useState, type CSSProperties } from "react";
import { CATALOG } from "@/engine/catalog";
import { nextTip, TIPS } from "@/engine/tips";
import { CLAUDE_ALONE, LONG_CHAT, MEASURED_ON, shortTokens, speech, weigh, type Weight } from "@/engine/weight";
import { Mascot } from "./Mascot";
import styles from "./TokenBuddy.module.css";

/** Everything ticked: the right end of the gauge. */
const FULL = weigh(CATALOG, CATALOG.map((i) => i.id)).total;
const SHOWN_PARTS = 3;
const MEASURED = new Date(`${MEASURED_ON}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

export type BuddySize = "full" | "slim";

interface MeterProps {
  readonly label: string;
  readonly tokens: number;
  readonly max: number;
  readonly tone: string;
  readonly big?: boolean;
}

/** One labelled bar. The figure is written next to it: the length and the colour only help the eye. */
function Meter({ label, tokens, max, tone, big = false }: MeterProps) {
  const width = `${Math.min(100, Math.max(0.6, (tokens / max) * 100))}%`;
  return (
    <div className={big ? styles.meterBig : styles.meter}>
      <span className={styles.meterLabel}>{label}</span>
      <span className={styles.meterValue}>{shortTokens(tokens)}</span>
      <div
        className={styles.track}
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={Math.min(tokens, max)}
        aria-valuetext={`about ${shortTokens(tokens)} tokens`}
      >
        <span className={styles.fill} data-tone={tone} style={{ "--w": width } as CSSProperties} />
      </div>
    </div>
  );
}

function Parts({ weight }: { readonly weight: Weight }) {
  const shown = weight.parts.slice(0, SHOWN_PARTS);
  const top = shown[0];
  if (!top) return null;
  return (
    <div className={styles.parts}>
      {shown.map((p) => (
        <Meter key={p.id} label={p.name} tokens={p.tokens} max={top.tokens} tone="part" />
      ))}
    </div>
  );
}

/** The same three things on one scale: what a setup adds is small next to a chat that was never cleared. */
function Compare({ weight }: { readonly weight: Weight }) {
  return (
    <div className={styles.parts}>
      <Meter label="Your setup" tokens={weight.total} max={LONG_CHAT} tone={weight.level} />
      <Meter label="Claude Code itself" tokens={CLAUDE_ALONE} max={LONG_CHAT} tone="part" />
      <Meter label="A long chat, never cleared" tokens={LONG_CHAT} max={LONG_CHAT} tone="heavy" />
      <p className={styles.small}>Claude reads the whole chat again at each message. Type save, then /clear, and you are back to the first two lines.</p>
    </div>
  );
}

interface TokenBuddyProps {
  readonly picks: readonly string[];
  readonly size: BuddySize;
  readonly onSize: (size: BuddySize) => void;
  readonly onClose: () => void;
}

/**
 * The mascot in the corner of step 2: what the chosen tools weigh at the start of every session.
 * It comes when a profile is clicked, folds into one line as soon as the person looks at the tools, and stays closed once closed.
 */
export function TokenBuddy({ picks, size, onSize, onClose }: TokenBuddyProps) {
  const [compare, setCompare] = useState(false);
  /** A tip holds until the tools change: then the mascot talks about the new weight. */
  const [given, setGiven] = useState<{ readonly tip: number; readonly picks: readonly string[] }>({ tip: -1, picks });
  const weight = weigh(CATALOG, picks);
  const gauge = <Meter label="Your setup" tokens={weight.total} max={FULL} tone={weight.level} big />;
  const full = size === "full";
  const tip = given.picks === picks ? TIPS[given.tip] : undefined;
  const say = tip ?? speech(weight);
  return (
    <aside
      className={full ? styles.full : styles.slim}
      aria-label="What your setup weighs"
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
    >
      <p className="visually-hidden" role="status">
        {full ? say : `Your setup adds about ${shortTokens(weight.total)} tokens.`}
      </p>
      <div className={styles.head}>
        <Mascot size={full ? 60 : 30} alive className={styles.mascot} />
        {full ? (
          <p className={styles.bubble} aria-hidden="true">
            {say}
          </p>
        ) : gauge}
        <div className={styles.corner}>
          <button type="button" className={styles.icon} aria-expanded={full} aria-label={full ? "Make it small" : "Show the details"} onClick={() => onSize(full ? "slim" : "full")}>
            <span aria-hidden="true">{full ? "–" : "+"}</span>
          </button>
          <button type="button" className={styles.icon} aria-label="Close" onClick={onClose}>
            <span aria-hidden="true">×</span>
          </button>
        </div>
      </div>
      {full ? (
        <>
          {compare ? <Compare weight={weight} /> : gauge}
          {compare ? null : <Parts weight={weight} />}
          <div className={styles.actions}>
            <button type="button" className={styles.action} aria-pressed={compare} onClick={() => setCompare(!compare)}>
              {compare ? "Back to my tools" : "Compare with a long chat"}
            </button>
            <button type="button" className={styles.action} onClick={() => setGiven({ tip: nextTip(given.tip), picks })}>
              {tip ? "Another tip" : "Give me a tip"}
            </button>
          </div>
          <p className={styles.small}>
            In tokens, the small pieces of words Claude reads. Measured on {MEASURED}, at the start of a session; opening a tool adds more.
          </p>
        </>
      ) : null}
    </aside>
  );
}
