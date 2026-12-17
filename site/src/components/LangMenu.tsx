"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { switchHash } from "@/engine/share";
import type { Language } from "@/engine/types";
import { LANGUAGE_LABEL, LANGUAGES, pathOf, type PagePath } from "@/i18n/langs";
import { Flag } from "./Flag";
import styles from "./LangMenu.module.css";

interface LangMenuProps {
  readonly lang: Language;
  /** The page we are on: the menu opens the same one in the other language. */
  readonly page: PagePath;
  readonly label: string;
}

/**
 * The flag in the header. A native <details>, so it opens without script; each language is a plain link to its own address.
 * With script, the choices already made on the page travel in the link, and a click outside or Escape closes the menu.
 */
export function LangMenu({ lang, page, label }: LangMenuProps) {
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const close = (focus: boolean) => {
      const el = menu.current;
      if (!el?.open) return;
      el.open = false;
      if (focus) el.querySelector("summary")?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!menu.current?.contains(e.target as Node)) close(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(true);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  /** Written at the last moment: the address changes with every choice. */
  const carry = (e: MouseEvent<HTMLAnchorElement>, to: Language) => {
    e.currentTarget.href = `${pathOf(to, page)}${switchHash(window.location.hash, lang, to)}`;
  };

  return (
    <details ref={menu} className={styles.menu}>
      <summary className={styles.button} aria-label={`${label}: ${LANGUAGE_LABEL[lang]}`} title={label}>
        <Flag lang={lang} className={styles.flag} />
        <svg className={styles.arrow} width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true" focusable="false">
          <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </summary>
      <ul className={styles.list}>
        {LANGUAGES.map((l) => (
          <li key={l}>
            <a href={pathOf(l, page)} hrefLang={l} lang={l} aria-current={l === lang ? "true" : undefined} onClick={(e) => carry(e, l)}>
              <Flag lang={l} className={styles.flag} />
              {LANGUAGE_LABEL[l]}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
