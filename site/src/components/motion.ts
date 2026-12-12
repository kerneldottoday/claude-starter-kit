import { useEffect, useState } from "react";

const KEY = "startite-motion";
const EVENT = "startite:motion";

/** Wants things still: reduced motion asked for, or a data saver turned on. Browser only. */
export function prefersStill(): boolean {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
  return reduce || saveData;
}

/** The person pressed "Pause animations". The page carries the answer; the browser keeps it for the next visit. */
export function isPaused(): boolean {
  const flag = document.documentElement.dataset.motion;
  if (flag) return flag === "off";
  try {
    return window.localStorage.getItem(KEY) === "off";
  } catch {
    return false;
  }
}

/** Pauses or resumes everything that moves by itself: the video, the crystal, the glint, the demo. */
export function setPaused(paused: boolean): void {
  document.documentElement.dataset.motion = paused ? "off" : "on";
  try {
    if (paused) window.localStorage.setItem(KEY, "off");
    else window.localStorage.removeItem(KEY);
  } catch {
    // Storage refused (private mode): the choice still holds for this visit.
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Nothing should move by itself: the system asks for it, or the person paused. */
export function wantsStill(): boolean {
  return prefersStill() || isPaused();
}

/** Calls back each time the person pauses or resumes. Returns the cleanup. */
export function onMotion(callback: () => void): () => void {
  window.addEventListener(EVENT, callback);
  return () => window.removeEventListener(EVENT, callback);
}

/** null until the page is live in the browser; then true when things must stand still, and it follows the pause button. */
export function useStill(): boolean | null {
  const [still, setStill] = useState<boolean | null>(null);
  useEffect(() => {
    const read = () => setStill(wantsStill());
    read();
    return onMotion(read);
  }, []);
  return still;
}

/** Calls onChange(true) when the element comes into view, onChange(false) when it leaves. Returns the cleanup. */
export function watchInView(el: Element, onChange: (inView: boolean) => void): () => void {
  const io = new IntersectionObserver((entries) => {
    const entry = entries[0];
    if (entry) onChange(entry.isIntersecting);
  });
  io.observe(el);
  return () => io.disconnect();
}
