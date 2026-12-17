"use client";

import { useEffect, useState } from "react";
import { LANGUAGE_LABEL, LANGUAGES } from "@/i18n/langs";
import { rain } from "./fx";
import { useText } from "./TextProvider";
import { whisper } from "./whisper";
import type { Settings } from "./useConfigurator";
import styles from "./Configurator.module.css";
import css from "./Extras.module.css";

interface Choice<V extends string> {
  readonly value: V;
  readonly label: string;
}

interface SegmentedProps<V extends string> {
  readonly legend: string;
  readonly name: string;
  readonly value: V;
  readonly choices: readonly Choice<V>[];
  readonly onChange: (value: V) => void;
}

function Segmented<V extends string>({ legend, name, value, choices, onChange }: SegmentedProps<V>) {
  return (
    <fieldset className={styles.fieldset}>
      <legend className={styles.legend}>{legend}</legend>
      <div className={styles.segmented}>
        {choices.map((c) => (
          <label key={c.value} className={c.value === value ? styles.segOn : styles.seg}>
            <input type="radio" name={name} value={c.value} aria-label={c.label} checked={c.value === value} onChange={() => onChange(c.value)} />
            {c.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

interface AboutYouProps {
  readonly settings: Settings;
  readonly onPhone: boolean;
  /** The plan or the experience is not the default: open "More options" so the person sees it. */
  readonly extras: boolean;
  readonly onChange: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
}

/** Step 1. Five choices everyone makes; the two with a safe default sit under "More options". */
export function AboutYou({ settings, onPhone, extras, onChange }: AboutYouProps) {
  const [open, setOpen] = useState(false);
  const { about: t, eggs } = useText();

  /** Opens by itself, never closes by itself: picking the default again must not fold the box under the pointer. */
  useEffect(() => {
    if (extras) setOpen(true);
  }, [extras]);

  return (
    <div className={styles.about}>
      <Segmented
        legend={onPhone ? t.computerPhone : t.computer}
        name="os"
        value={settings.os}
        choices={[
          { value: "mac", label: "Mac" },
          { value: "windows", label: "Windows" },
          { value: "linux", label: "Linux" },
        ]}
        onChange={(v) => onChange("os", v)}
      />
      <Segmented
        legend={t.situation}
        name="situation"
        value={settings.situation}
        choices={[
          { value: "fresh", label: t.fresh },
          { value: "installed", label: t.installed },
          { value: "update", label: t.update },
        ]}
        onChange={(v) => onChange("situation", v)}
      />
      <Segmented
        legend={t.language}
        name="language"
        value={settings.language}
        choices={LANGUAGES.map((value) => ({ value, label: LANGUAGE_LABEL[value] }))}
        onChange={(v) => onChange("language", v)}
      />
      <Segmented
        legend={t.caution}
        name="caution"
        value={settings.caution}
        choices={[
          { value: "careful", label: t.careful },
          { value: "relaxed", label: t.relaxed },
        ]}
        onChange={(v) => onChange("caution", v)}
      />
      <div className={styles.fieldset}>
        <label className={styles.legend} htmlFor="name">
          {t.name} <span className="muted">{t.nameNote}</span>
        </label>
        <input
          id="name"
          className={styles.text}
          type="text"
          maxLength={40}
          autoComplete="given-name"
          value={settings.name}
          onChange={(e) => onChange("name", e.target.value)}
        />
      </div>
      <details className={css.more} open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
        <summary>{t.more}</summary>
        <div className={css.moreGrid}>
          <Segmented
            legend={t.plan}
            name="plan"
            value={settings.plan}
            choices={[
              { value: "pro", label: "Pro" },
              { value: "max", label: "Max" },
              { value: "ultra", label: "Ultra" },
            ]}
            onChange={(v) => onChange("plan", v)}
          />
          <Segmented
            legend={t.level}
            name="level"
            value={settings.level}
            choices={[
              { value: "new", label: t.levelNew },
              { value: "some", label: t.levelSome },
            ]}
            onChange={(v) => {
              // Someone who knows the terminal: the page shows them the characters behind it.
              if (v === "some") {
                rain();
                whisper(eggs.realWorld);
              }
              onChange("level", v);
            }}
          />
        </div>
      </details>
    </div>
  );
}
