import type { CatalogItem } from "./types";

/**
 * "New & checked": recent tools that /lvlup may suggest, before they earn a card on the page. Three at most.
 * They are spotted in the trends (GitHub Trending, skills.sh, Claude's directory), but a trend is never a reason to be here:
 * each one is read, installed for real and weighed first, then approved by hand.
 * Claude skips a line checked more than 60 days ago: an entry nobody checks again leaves by itself.
 */
export const NEW_PICKS_MAX = 3;
export const NEW_PICKS_DAYS = 60;

export interface NewPick extends CatalogItem {
  readonly verifiedAt: string;
  /** Tokens loaded at the start of each session, measured like STARTUP in weight.ts. */
  readonly tokens: number;
}

export const NEW_PICKS: readonly NewPick[] = [];
