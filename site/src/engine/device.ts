import type { Os } from "./types";

export type Device = "phone" | "computer";

/**
 * Claude Code runs on a computer. A phone or tablet can read the page, not run the steps.
 * An iPad says "Macintosh" like a Mac: its touch screen gives it away.
 */
export function detectDevice(userAgent: string, touchPoints = 0): Device {
  if (/Android|iPhone|iPad|iPod|Mobile/i.test(userAgent)) return "phone";
  return /Macintosh/i.test(userAgent) && touchPoints > 1 ? "phone" : "computer";
}

/**
 * Mac, Windows or Linux, from the browser. null when we can't know: a phone or tablet says nothing about
 * the person's computer, and Startite has no steps for a Chromebook (ChromeOS says "Linux" too).
 */
export function detectOs(userAgent: string, touchPoints = 0): Os | null {
  if (detectDevice(userAgent, touchPoints) === "phone") return null;
  if (/Macintosh|Mac OS X/i.test(userAgent)) return "mac";
  if (/Windows/i.test(userAgent)) return "windows";
  return /Linux|X11/i.test(userAgent) && !/CrOS/i.test(userAgent) ? "linux" : null;
}
