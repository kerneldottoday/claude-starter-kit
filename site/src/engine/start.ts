import { detectDevice, detectOs, type Device } from "./device";
import { decodeShare, sharedOs } from "./share";
import type { Archetype, CatalogItem, Shareable } from "./types";

/** Where the page starts from: the link if there is one, else the defaults, with the computer we can see. */
export interface Start {
  readonly setup: Shareable;
  readonly device: Device;
  /** false = nobody chose the computer and we could not see it (a phone): the link must not carry a guess. */
  readonly osKnown: boolean;
  /** true = the choices come from the address, not from the person in front of the page. */
  readonly fromLink: boolean;
}

export interface Browser {
  readonly hash: string;
  readonly userAgent: string;
  readonly touchPoints: number;
}

/** Pure: everything the page reads from the browser on load goes through here. The hash is untrusted. */
export function startFrom(
  browser: Browser,
  catalog: readonly CatalogItem[],
  archetypes: readonly Archetype[],
  defaults: Shareable,
): Start {
  const device = detectDevice(browser.userAgent, browser.touchPoints);
  const seen = detectOs(browser.userAgent, browser.touchPoints);
  const local: Shareable = { ...defaults, os: seen ?? defaults.os };
  const shared = decodeShare(browser.hash, catalog, archetypes, local);
  if (!shared) return { setup: local, device, osKnown: seen !== null, fromLink: false };
  return { setup: shared, device, osKnown: seen !== null || sharedOs(browser.hash) !== null, fromLink: true };
}
