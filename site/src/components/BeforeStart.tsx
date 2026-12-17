"use client";

import { useRef, useState } from "react";
import type { Device } from "@/engine/device";
import { useText } from "./TextProvider";
import styles from "./Extras.module.css";

interface SendLinkProps {
  readonly url: string;
  readonly lead: string;
}

type CopyStatus = "idle" | "copied" | "select";

const COPIED_MS = 2000;

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/** The link that reopens the page with the same choices. Copy it, or mail it to yourself. */
export function SendLink({ url, lead }: SendLinkProps) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const inputRef = useRef<HTMLInputElement>(null);
  const { send: t, copy: { copied } } = useText();
  const mail = `mailto:?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(`${t.body}\n${url}`)}`;

  /** If the browser refuses the clipboard, the link gets selected and we say so: one more key press does it. */
  const onCopy = async () => {
    if (await copyText(url)) {
      setStatus("copied");
      window.setTimeout(() => setStatus((s) => (s === "copied" ? "idle" : s)), COPIED_MS);
      return;
    }
    inputRef.current?.focus();
    inputRef.current?.select();
    setStatus("select");
  };

  return (
    <div className={styles.send}>
      <p>{lead}</p>
      <div className={styles.sendRow}>
        <input
          ref={inputRef}
          className={styles.sendInput}
          type="text"
          readOnly
          value={url}
          aria-label={t.link}
          onFocus={(e) => e.currentTarget.select()}
        />
        <button type="button" className="btn-ghost" onClick={() => void onCopy()}>
          {status === "copied" ? copied : t.copy}
        </button>
        <a className={styles.sendMail} href={mail}>
          {t.mail}
        </a>
      </div>
      <p className={styles.sendNote} role="status">
        {status === "copied" ? t.copied : status === "select" ? t.blocked : ""}
      </p>
    </div>
  );
}

interface BeforeStartProps {
  readonly device: Device;
  readonly shareUrl: string;
}

/** What you need before step 1, and what to do if you opened the page on a phone. */
export function BeforeStart({ device, shareUrl }: BeforeStartProps) {
  const t = useText().before;
  return (
    <section className={styles.before} aria-labelledby="before-title">
      <h2 id="before-title" className={styles.beforeTitle}>
        {t.title}
      </h2>
      <ul className={styles.beforeList}>
        {t.list.map((b) => (
          <li key={b.id}>
            <strong>{b.title}</strong>
            <span>
              {b.body}
              {b.link ? (
                <>
                  {" "}
                  <a className="go-link" href={b.link.href}>
                    {b.link.label} <span aria-hidden="true">→</span>
                  </a>
                </>
              ) : null}
            </span>
          </li>
        ))}
      </ul>
      {device === "phone" ? (
        <div className={styles.phone} role="note">
          <strong>{t.phone}</strong>
          <SendLink url={shareUrl} lead={t.phoneLead} />
        </div>
      ) : null}
    </section>
  );
}
