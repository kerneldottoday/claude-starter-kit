import type { ReactNode } from "react";
import type { Language } from "@/engine/types";

/** Drawn here, not typed as emoji: Windows shows the letters "FR" instead of the flag. All on a 24×16 grid. */
const DRAWING: Readonly<Record<Language, ReactNode>> = {
  en: (
    <>
      <path fill="#012169" d="M0 0h24v16H0z" />
      <path stroke="#fff" strokeWidth="3.2" d="M0 0l24 16M24 0L0 16" />
      <path stroke="#c8102e" strokeWidth="1.3" d="M0 0l24 16M24 0L0 16" />
      <path stroke="#fff" strokeWidth="5.2" d="M12 0v16M0 8h24" />
      <path stroke="#c8102e" strokeWidth="3" d="M12 0v16M0 8h24" />
    </>
  ),
  fr: (
    <>
      <path fill="#fff" d="M0 0h24v16H0z" />
      <path fill="#0055a4" d="M0 0h8v16H0z" />
      <path fill="#ef4135" d="M16 0h8v16h-8z" />
    </>
  ),
  es: (
    <>
      <path fill="#aa151b" d="M0 0h24v16H0z" />
      <path fill="#f1bf00" d="M0 4h24v8H0z" />
    </>
  ),
  de: (
    <>
      <path fill="#1a1a1a" d="M0 0h24v5.34H0z" />
      <path fill="#d00" d="M0 5.33h24v5.34H0z" />
      <path fill="#ffce00" d="M0 10.66h24V16H0z" />
    </>
  ),
};

/** Decoration: the name of the language is always written next to it, or read out by the button that holds it. */
export function Flag({ lang, className }: { readonly lang: Language; readonly className?: string | undefined }) {
  return (
    <svg className={className} width="24" height="16" viewBox="0 0 24 16" fill="none" aria-hidden="true" focusable="false">
      {DRAWING[lang]}
    </svg>
  );
}
