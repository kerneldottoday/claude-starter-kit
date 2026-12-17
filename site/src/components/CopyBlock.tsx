"use client";

import { useRef, useState } from "react";
import { fill } from "@/engine/text";
import { celebrate } from "./fx";
import { useText } from "./TextProvider";
import styles from "./Configurator.module.css";

interface CopyBlockProps {
  readonly label: string;
  readonly text: string;
  readonly tall?: boolean;
  /** Petals when it is copied: for the one that matters, the prompt. */
  readonly petals?: boolean;
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/** A read-only block with a Copy button. If the clipboard is blocked, the text gets selected instead. */
export function CopyBlock({ label, text, tall = false, petals = false }: CopyBlockProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "select">("idle");
  const preRef = useRef<HTMLPreElement>(null);
  const t = useText().copy;

  const onCopy = async (button: Element) => {
    const pre = preRef.current;
    if (await copyText(text)) {
      setStatus("copied");
      if (petals) celebrate(button);
      window.setTimeout(() => setStatus("idle"), 2000);
      return;
    }
    if (pre) window.getSelection()?.selectAllChildren(pre);
    setStatus("select");
  };

  return (
    <div className={styles.copy}>
      <div className={styles.copyBar}>
        <span>{label}</span>
        <button type="button" className={styles.copyBtn} onClick={(e) => void onCopy(e.currentTarget)}>
          {status === "copied" ? t.copied : t.copy}
        </button>
      </div>
      {/* Long texts scroll: the block takes the focus so the arrow keys can scroll it. */}
      <pre ref={preRef} className={tall ? styles.preTall : styles.pre} tabIndex={0} role="group" aria-label={fill(t.group, { label })}>
        {text}
      </pre>
      <span className="visually-hidden" aria-live="polite">
        {status === "copied" ? t.done : status === "select" ? t.selected : ""}
      </span>
    </div>
  );
}
