import type Lenis from "lenis";

/** The soft scroll while it runs, null when it is off (phone, reduced motion, paused, or before the page is live). */
let active: Lenis | null = null;

export function setSoftScroll(lenis: Lenis | null): void {
  active = lenis;
}

/**
 * Brings an element to the top of the page. Goes through the soft scroll when it runs: a native scroll
 * started while it is on gets overridden by it. The header offset comes from scroll-padding-top in both cases.
 */
export function scrollToElement(el: HTMLElement): void {
  if (active) active.scrollTo(el);
  else el.scrollIntoView({ block: "start" });
}

/** A link to one question of the FAQ opens its answer: landing on a closed question would look broken. */
export function openAnswer(hash: string): void {
  if (hash.length < 2 || hash.includes("?")) return;
  const target = document.getElementById(hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
}

/** Runs before the scroll, whatever the device and the motion settings, keyboard included. */
export function openAnswerOnClick(event: MouseEvent): void {
  const link = (event.target as Element | null)?.closest?.("a[href^='#']");
  openAnswer(link?.getAttribute("href") ?? "");
}

/**
 * A mouse click on a link to a section of this page (#setup, #understand): the soft scroll takes it there.
 * Keyboard activation (detail 0, the skip link) and hash routes with no element (#my?os=...) stay native.
 */
export function softAnchorClick(event: MouseEvent): void {
  if (!active || event.detail === 0 || event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = (event.target as Element | null)?.closest?.("a[href^='#']");
  const hash = link?.getAttribute("href") ?? "";
  if (hash.length < 2) return;
  const target = document.getElementById(decodeURIComponent(hash.slice(1)));
  if (!target) return;
  event.preventDefault();
  active.scrollTo(target);
  history.pushState(null, "", hash);
}
