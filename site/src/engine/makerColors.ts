import type { CatalogItem } from "./types";

/**
 * The colour of a small dot shown before "By …" on every tool card. Colour only, never a logo.
 * Each value is what the maker publishes itself, read on 13/12/2026:
 *  - Anthropic #D97757: the clay orange of anthropic.com/claude
 *  - Startite #FF3D7F: the mascot's pink (--accent in globals.css)
 *  - Zapier #FF4F00: zapier.com/brand · Node.js (OpenJS Foundation) #5FA04E: nodejs.org/en/about/branding
 *  - Todoist (Doist) #E44332: its web manifest · HubSpot #FF7A59: its theme-color
 *  - From each official favicon: Google #3086FF, Canva #01C3CC, WordPress.com (Automattic) #3858E9,
 *    Quizlet #4255FF, Wolfram #DD1100, Firecrawl #FA5D19, Microsoft #00A4EF (the blue of its four squares)
 *  - Black-and-white brands (Notion, GitHub, Vercel, Unsplash): white
 * Community tools get no brand colour: a hollow grey ring, so they never look like a company's.
 */
export const MAKER_COLOR: Readonly<Record<string, string>> = {
  Anthropic: "#D97757",
  Startite: "#FF3D7F",
  Google: "#3086FF",
  Notion: "#FFFFFF",
  GitHub: "#FFFFFF",
  Vercel: "#FFFFFF",
  Canva: "#01C3CC",
  Zapier: "#FF4F00",
  Doist: "#E44332",
  HubSpot: "#FF7A59",
  Automattic: "#3858E9",
  Quizlet: "#4255FF",
  "Wolfram Research": "#DD1100",
  Firecrawl: "#FA5D19",
  Unsplash: "#FFFFFF",
  "OpenJS Foundation": "#5FA04E",
  Microsoft: "#00A4EF",
};

/** The dot colour for one tool, or null for a community tool (shown as a hollow ring). */
export function makerColor(item: CatalogItem): string | null {
  if (item.origin === "community") return null;
  const maker = item.origin === "anthropic" ? "Anthropic" : item.origin === "startite" ? "Startite" : (item.by ?? "");
  const color = MAKER_COLOR[maker];
  if (color === undefined) throw new Error(`No colour for maker "${maker}" (${item.id}): add it to MAKER_COLOR`);
  return color;
}
