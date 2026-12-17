"use client";

import { useState, type CSSProperties } from "react";
import { CATALOG } from "@/engine/catalog";
import { fill } from "@/engine/text";
import { nextTip } from "@/engine/tips";
import { CLAUDE_ALONE, LONG_CHAT, MEASURED_ON, speech, tokensIn, weigh, type Weight } from "@/engine/weight";
import { formatDay } from "@/i18n/dates";
import { Mascot } from "./Mascot";
import { useSite, useText } from "./TextProvider";
import styles from "./TokenBuddy.module.css";

/** Everything ticked: the right end of the gauge. */
const FULL = weigh(CATALOG, CATALOG.map((i) => i.id)).total;
const SHOWN_PARTS = 3;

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
  const { buddy, speech: { decimal } } = useText();
  const short = tokensIn(tokens, decimal);
  const width = `${Math.min(100, Math.max(0.6, (tokens / max) * 100))}%`;
  return (
    <div className={big ? styles.meterBig : styles.meter}>
      <span className={styles.meterLabel}>{label}</span>
      <span className={styles.meterValue}>{short}</span>
      <div
        className={styles.track}
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={Math.min(tokens, max)}
        aria-valuetext={fill(buddy.about, { tokens: short })}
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
  const t = useText().buddy;
  return (
    <div className={styles.parts}>
      <Meter label={t.setup} tokens={weight.total} max={LONG_CHAT} tone={weight.level} />
      <Meter label={t.itself} tokens={CLAUDE_ALONE} max={LONG_CHAT} tone="part" />
      <Meter label={t.long} tokens={LONG_CHAT} max={LONG_CHAT} tone="heavy" />
      <p className={styles.small}>{t.compareNote}</p>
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
  const { t: text, catalog } = useSite();
  const t = text.buddy;
  const weight = weigh(catalog, picks, text.summary.packs);
  const gauge = <Meter label={t.setup} tokens={weight.total} max={FULL} tone={weight.level} big />;
  const full = size === "full";
  const tip = given.picks === picks ? text.tips.list[given.tip] : undefined;
  const say = tip ?? speech(weight, text.speech);
  return (
    <aside
      className={full ? styles.full : styles.slim}
      aria-label={t.label}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
    >
      <p className="visually-hidden" role="status">
        {full ? say : fill(t.adds, { tokens: tokensIn(weight.total, text.speech.decimal) })}
      </p>
      <div className={styles.head}>
        <Mascot size={full ? 60 : 30} alive className={styles.mascot} />
        {full ? (
          <p className={styles.bubble} aria-hidden="true">
            {say}
          </p>
        ) : gauge}
        <div className={styles.corner}>
          <button type="button" className={styles.icon} aria-expanded={full} aria-label={full ? t.small : t.details} onClick={() => onSize(full ? "slim" : "full")}>
            <span aria-hidden="true">{full ? "–" : "+"}</span>
          </button>
          <button type="button" className={styles.icon} aria-label={t.close} onClick={onClose}>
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
              {compare ? t.back : t.compare}
            </button>
            <button type="button" className={styles.action} onClick={() => setGiven({ tip: nextTip(given.tip), picks })}>
              {tip ? text.tips.another : text.tips.give}
            </button>
          </div>
          <p className={styles.small}>
            {fill(t.note, { date: formatDay(MEASURED_ON, text.dates) })}
          </p>
        </>
      ) : null}
    </aside>
  );
}
