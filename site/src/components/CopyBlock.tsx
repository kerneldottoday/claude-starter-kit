"use client";

import { useRef, useState } from "react";
import styles from "./Configurator.module.css";

interface CopyBlockProps {
  readonly label: string;
  readonly text: string;
  readonly tall?: boolean;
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
export function CopyBlock({ label, text, tall = false }: CopyBlockProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "select">("idle");
  const preRef = useRef<HTMLPreElement>(null);

  const onCopy = async () => {
    const pre = preRef.current;
    if (await copyText(text)) {
      setStatus("copied");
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
        <button type="button" className={styles.copyBtn} onClick={() => void onCopy()}>
          {status === "copied" ? "Copied ✓" : "Copy"}
        </button>
      </div>
      {/* Long texts scroll: the block takes the focus so the arrow keys can scroll it. */}
      <pre ref={preRef} className={tall ? styles.preTall : styles.pre} tabIndex={0} role="group" aria-label={`${label}: text to copy`}>
        {text}
      </pre>
      <span className="visually-hidden" aria-live="polite">
        {status === "copied" ? "Copied to the clipboard" : status === "select" ? "Text selected, press Ctrl+C or Cmd+C" : ""}
      </span>
    </div>
  );
}
