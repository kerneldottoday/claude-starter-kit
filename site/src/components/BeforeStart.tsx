"use client";

import { useRef, useState } from "react";
import { BEFORE } from "@/engine/content";
import type { Device } from "@/engine/device";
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
  const mail = `mailto:?subject=${encodeURIComponent("My Startite setup")}&body=${encodeURIComponent(`Open this on your computer:\n${url}`)}`;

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
          aria-label="Link to this setup"
          onFocus={(e) => e.currentTarget.select()}
        />
        <button type="button" className="btn-ghost" onClick={() => void onCopy()}>
          {status === "copied" ? "Copied ✓" : "Copy the link"}
        </button>
        <a className={styles.sendMail} href={mail}>
          Email it to me
        </a>
      </div>
      <p className={styles.sendNote} role="status">
        {status === "copied" ? "Link copied." : status === "select" ? "Your browser blocked the copy. The link is selected: press Ctrl+C (Cmd+C on a Mac)." : ""}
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
  return (
    <section className={styles.before} aria-labelledby="before-title">
      <h2 id="before-title" className={styles.beforeTitle}>
        Before you start
      </h2>
      <ul className={styles.beforeList}>
        {BEFORE.map((b) => (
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
          <strong>You&apos;re on a phone or a tablet.</strong>
          <SendLink url={shareUrl} lead="Make your choices below, then send this link to your computer and finish there. It keeps your choices." />
        </div>
      ) : null}
    </section>
  );
}
