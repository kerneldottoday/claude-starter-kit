"use client";

import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { KONAMI, konamiStep, magicWord, typeKey, type MagicWord } from "@/engine/eggs";
import type { Language } from "@/engine/types";
import { LANGUAGES, pathOf } from "@/i18n/langs";
import { gust } from "./fx";
import { Mascot } from "./Mascot";
import { useText } from "./TextProvider";
import { onWhisper } from "./whisper";
import styles from "./Eggs.module.css";

/** Loaded only for the person who types the code. */
const SecretGame = lazy(() => import("./SecretGame").then((m) => ({ default: m.SecretGame })));

const SAID_MS = 7000;
const NOT_TEXT = new Set(["checkbox", "radio", "button", "submit"]);

/** Somebody is writing: in a field, or with a shortcut. Their letters are not for us. */
function isWriting(e: KeyboardEvent): boolean {
  if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing || e.repeat) return true;
  const el = e.target;
  if (!(el instanceof HTMLElement)) return false;
  if (el instanceof HTMLInputElement) return !NOT_TEXT.has(el.type);
  return el.isContentEditable || el.closest("textarea, select, dialog") !== null;
}

/** The language of the page the person comes from, when it is another page of this site. */
function cameFrom(): Language | null {
  const [visit] = performance.getEntriesByType("navigation");
  if (!(visit instanceof PerformanceNavigationTiming) || visit.type !== "navigate" || !document.referrer) return null;
  const from = new URL(document.referrer);
  if (from.origin !== window.location.origin) return null;
  return LANGUAGES.find((l) => l !== "en" && (from.pathname === pathOf(l) || from.pathname.startsWith(`${pathOf(l)}/`))) ?? "en";
}

/** The page itself, behind the wind: out of sight and out of reach, but nothing in it is lost. */
function setCleared(on: boolean): void {
  document.querySelector("main")?.toggleAttribute("inert", on);
  document.documentElement.toggleAttribute("data-cleared", on);
}

interface Said {
  readonly text: string;
  readonly id: number;
}

/**
 * The winks of the page. The three words Startite teaches answer when they are typed anywhere;
 * an old game code opens the petal game; the crystal comments on a few things. Nothing is stored, nothing is sent.
 */
export function Eggs() {
  const { lang, eggs: t } = useText();
  const [said, setSaid] = useState<Said | null>(null);
  const [cleared, setClearedState] = useState(false);
  const [secret, setSecret] = useState(false);
  const isCleared = useRef(false);
  const back = useRef<HTMLButtonElement>(null);
  /** Where the keyboard was before the wind: it goes back there. */
  const place = useRef<Element | null>(null);

  const say = useCallback((text: string) => setSaid((old) => ({ text, id: (old?.id ?? 0) + 1 })), []);
  const clear = useCallback((on: boolean) => {
    isCleared.current = on;
    setCleared(on);
    setClearedState(on);
  }, []);
  const bringBack = useCallback(() => {
    clear(false);
    if (place.current instanceof HTMLElement) place.current.focus({ preventScroll: true });
    say(t.resumed);
  }, [clear, say, t]);

  useEffect(() => onWhisper(say), [say]);

  /** A line leaves by itself, except the one that holds the button to bring the page back. */
  useEffect(() => {
    if (!said || cleared) return;
    const timer = window.setTimeout(() => setSaid(null), SAID_MS);
    return () => window.clearTimeout(timer);
  }, [said, cleared]);

  useEffect(() => {
    if (cleared) back.current?.focus({ preventScroll: true });
  }, [cleared]);

  useEffect(() => {
    const from = cameFrom();
    if (from && from !== lang) say(t.switched);
  }, [lang, say, t]);

  useEffect(() => {
    // On purpose: a hello to whoever opens the browser's console.
    console.info(`%c   /\\\n  /  \\\n | >_ |\n  \\  /\n   \\/\n\n${t.console}`, "color:#ff8db3;font-family:monospace");
  }, [t]);

  useEffect(() => {
    const answer: Readonly<Record<MagicWord, () => void>> = {
      save: () => say(t.save),
      resume: () => (isCleared.current ? bringBack() : say(t.resume)),
      clear: () => {
        if (isCleared.current) return;
        place.current = document.activeElement;
        gust();
        clear(true);
        say(t.cleared);
      },
    };
    let letters = "";
    let code = 0;
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === "Escape" && isCleared.current) return bringBack();
      if (isWriting(e)) return;
      code = konamiStep(code, e.key);
      if (code === KONAMI.length) {
        code = 0;
        // The lost page already is the game.
        if (!document.querySelector("[data-petal-game]")) setSecret(true);
        return;
      }
      letters = typeKey(letters, e.key);
      const word = magicWord(letters);
      if (!word) return;
      letters = "";
      answer[word]();
    };
    /** Somebody who follows a link of the menu wants the page: it comes back by itself. */
    const onClick = (e: MouseEvent): void => {
      if (isCleared.current && e.target instanceof Element && e.target.closest("a")) clear(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick, true);
      if (isCleared.current) setCleared(false);
    };
  }, [bringBack, clear, say, t]);

  return (
    <>
      <div className={styles.corner} role="status">
        {said ? (
          <div key={said.id} className={styles.said}>
            <Mascot size={34} alive />
            <p>{said.text}</p>
            {cleared ? (
              <button ref={back} type="button" className="btn-primary" onClick={bringBack}>
                {t.bringBack}
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
      {secret ? (
        <Suspense fallback={null}>
          <SecretGame onClose={() => setSecret(false)} />
        </Suspense>
      ) : null}
    </>
  );
}
