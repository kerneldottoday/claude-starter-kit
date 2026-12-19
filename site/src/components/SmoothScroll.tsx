"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { onMotion, wantsStill } from "./motion";
import { openAnswer, openAnswerOnClick, setSoftScroll, softAnchorClick } from "./scroll";

/** How fast the page catches up with the wheel: 0.1 settles in about a third of a second, soft without dragging. */
const LERP = 0.1;

/** Inside an open dialog (the quiz), the wheel scrolls the dialog natively, never the page behind it. */
const insideDialog = (node: HTMLElement): boolean => node.closest("dialog") !== null;

/** Keys that scroll the page natively: pressed while the page still glides, the glide stops and the key wins. */
const SCROLL_KEYS = new Set(["End", "Home", "PageDown", "PageUp", "ArrowDown", "ArrowUp", " "]);

/**
 * A soft wheel scroll (Lenis): the page glides a short moment after the wheel, then settles.
 * Mouse and trackpad only, phones keep their own scroll. Off when the system asks for less motion
 * or when the person presses "Pause animations", like everything else that moves.
 * Clicks on section links go through it (see scroll.ts), so it never fights a native scroll.
 */
export function SmoothScroll() {
  useEffect(() => {
    let lenis: Lenis | null = null;
    const sync = () => {
      if (wantsStill()) {
        lenis?.destroy();
        lenis = null;
      } else if (!lenis) {
        lenis = new Lenis({ autoRaf: true, lerp: LERP, allowNestedScroll: true, prevent: insideDialog });
      }
      setSoftScroll(lenis);
    };
    sync();
    const stopMotion = onMotion(sync);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduce.addEventListener("change", sync);
    openAnswer(window.location.hash);
    document.addEventListener("click", openAnswerOnClick);
    document.addEventListener("click", softAnchorClick);
    const onKey = (event: KeyboardEvent) => {
      if (!lenis || !SCROLL_KEYS.has(event.key) || lenis.isScrolling !== "smooth") return;
      lenis.stop();
      lenis.start();
    };
    window.addEventListener("keydown", onKey, true);
    return () => {
      stopMotion();
      reduce.removeEventListener("change", sync);
      document.removeEventListener("click", openAnswerOnClick);
      document.removeEventListener("click", softAnchorClick);
      window.removeEventListener("keydown", onKey, true);
      lenis?.destroy();
      setSoftScroll(null);
    };
  }, []);
  return null;
}
