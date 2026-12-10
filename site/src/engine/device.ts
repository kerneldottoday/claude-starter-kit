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
 * Mac or Windows, from the browser. null when we can't know: a phone or tablet says nothing about
 * the person's computer, and Startite has no steps for other systems (Linux, ChromeOS).
 */
export function detectOs(userAgent: string, touchPoints = 0): Os | null {
  if (detectDevice(userAgent, touchPoints) === "phone") return null;
  if (/Macintosh|Mac OS X/i.test(userAgent)) return "mac";
  return /Windows/i.test(userAgent) ? "windows" : null;
}
